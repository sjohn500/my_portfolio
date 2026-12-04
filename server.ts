import "dotenv/config";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { WebSocketServer, WebSocket } from "ws";
import { GoogleGenAI, Modality } from "@google/genai";
import type { LiveServerMessage, LiveConnectConfig, Session } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === "production";

const ALLOWED_VOICES = new Set(["Puck", "Charon", "Kore", "Fenrir", "Zephyr"]);
const LANGUAGE_CODE_RE = /^[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*$/;

function createLiveClient(): GoogleGenAI {
  return new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    apiVersion: "v1beta",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function sendJson(ws: WebSocket, payload: Record<string, unknown>): void {
  if (ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(payload));
  }
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  const server = http.createServer(app);
  const wss = new WebSocketServer({ noServer: true });

  server.on("upgrade", (request, socket, head) => {
    const url = new URL(
      request.url ?? "/",
      `http://${request.headers.host ?? "localhost"}`
    );
    if (url.pathname === "/ws/translate") {
      wss.handleUpgrade(request, socket, head, (ws) => {
        wss.emit("connection", ws, request);
      });
    }
  });

  wss.on("connection", async (clientWs, request) => {
    const url = new URL(
      request.url ?? "/",
      `http://${request.headers.host ?? "localhost"}`
    );
    const rawLang = url.searchParams.get("targetLanguageCode")?.trim() || "es";
    const targetLanguageCode = LANGUAGE_CODE_RE.test(rawLang) ? rawLang : "es";
    const rawVoice = url.searchParams.get("voiceName")?.trim() || "";
    const voiceName = ALLOWED_VOICES.has(rawVoice) ? rawVoice : "";
    const echoTargetLanguage =
      url.searchParams.get("echoTargetLanguage") === "true";

    if (!process.env.GEMINI_API_KEY) {
      sendJson(clientWs, {
        type: "error",
        message:
          "GEMINI_API_KEY is not configured on the server. Add it in Settings > Secrets.",
      });
      clientWs.close(1011, "Missing API key");
      return;
    }

    const liveAi = createLiveClient();
    let activeSession: Session | null = null;
    let closedByClient = false;

    const config: LiveConnectConfig = {
      responseModalities: [Modality.AUDIO],
      inputAudioTranscription: {},
      outputAudioTranscription: {},
      translationConfig: {
        targetLanguageCode,
        echoTargetLanguage,
      },
    };

    if (voiceName) {
      config.speechConfig = {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName },
        },
      };
    }

    const sessionPromise = liveAi.live
      .connect({
        model: "gemini-4-live-translate",
        config,
        callbacks: {
          onopen: () => {
            sendJson(clientWs, {
              type: "ready",
              targetLanguageCode,
              voiceName: voiceName || "Auto",
            });
          },
          onmessage: (message: LiveServerMessage) => {
            const content = message.serverContent;
            if (content?.inputTranscription?.text) {
              sendJson(clientWs, {
                type: "inputTranscript",
                text: content.inputTranscription.text,
              });
            }
            if (content?.outputTranscription?.text) {
              sendJson(clientWs, {
                type: "outputTranscript",
                text: content.outputTranscription.text,
              });
            }
            if (content?.interrupted) {
              sendJson(clientWs, { type: "interrupted" });
            }
            if (content?.turnComplete) {
              sendJson(clientWs, { type: "turnComplete" });
            }
            for (const part of content?.modelTurn?.parts ?? []) {
              if (part.inlineData?.data) {
                sendJson(clientWs, {
                  type: "audio",
                  data: part.inlineData.data,
                });
              }
            }
          },
          onerror: (event) => {
            sendJson(clientWs, {
              type: "error",
              message:
                event?.message ||
                "Gemini Live translation encountered a connection error.",
            });
          },
          onclose: (event) => {
            if (!closedByClient) {
              sendJson(clientWs, {
                type: "closed",
                reason: event?.reason || "Live translation session ended.",
              });
              if (clientWs.readyState === WebSocket.OPEN) {
                clientWs.close();
              }
            }
          },
        },
      })
      .then((session) => {
        if (closedByClient) {
          session.close();
          return null;
        }
        activeSession = session;
        return session;
      })
      .catch((err: unknown) => {
        const message =
          err instanceof Error
            ? err.message
            : "Failed to connect to Gemini Live translation.";
        sendJson(clientWs, { type: "error", message });
        if (clientWs.readyState === WebSocket.OPEN) {
          clientWs.close(1011, "Upstream connection failed");
        }
        return null;
      });

    clientWs.on("message", async (raw) => {
      try {
        const msg = JSON.parse(raw.toString()) as {
          type?: string;
          audio?: string;
        };
        if (msg.type === "stop") {
          closedByClient = true;
          const s = activeSession ?? (await sessionPromise);
          s?.close();
          clientWs.close();
          return;
        }
        if (typeof msg.audio === "string" && msg.audio.length > 0) {
          const s = activeSession ?? (await sessionPromise);
          if (s && !closedByClient) {
            s.sendRealtimeInput({
              audio: {
                data: msg.audio,
                mimeType: "audio/pcm;rate=16000",
              },
            });
          }
        }
      } catch {
        sendJson(clientWs, {
          type: "error",
          message: "Invalid audio payload sent to translation bridge.",
        });
      }
    });

    clientWs.on("close", async () => {
      closedByClient = true;
      const s = activeSession ?? (await sessionPromise);
      try {
        s?.close();
      } catch {
        // Ignore close errors during teardown
      }
    });
  });

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
