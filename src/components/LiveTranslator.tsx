import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Copy,
  Check,
  Languages,
  Mic,
  MicOff,
  Square,
  Trash2,
  Volume2,
} from "lucide-react";
import { PRESET_VOICES, TARGET_LANGUAGES } from "../data/portfolio";
import { float32ToInt16Base64, PcmPlayer } from "../utils/audioPcm";

type ConnectionState = "idle" | "connecting" | "live" | "error";

interface TranscriptTurn {
  id: string;
  inputText: string;
  outputText: string;
  targetLanguage: string;
  timestamp: string;
}

export function LiveTranslator() {
  const [targetLang, setTargetLang] = useState("es");
  const [voiceName, setVoiceName] = useState("Zephyr");
  const [echoTarget, setEchoTarget] = useState(false);
  const [status, setStatus] = useState<ConnectionState>("idle");
  const [muted, setMuted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [inputLevel, setInputLevel] = useState(0);
  const [liveInput, setLiveInput] = useState("");
  const [liveOutput, setLiveOutput] = useState("");
  const [turns, setTurns] = useState<TranscriptTurn[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const wsRef = useRef<WebSocket | null>(null);
  const mutedRef = useRef(false);
  const liveInputRef = useRef("");
  const liveOutputRef = useRef("");
  const targetLangRef = useRef(targetLang);

  const inputAudioCtxRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const rafRef = useRef<number | null>(null);
  const playerRef = useRef<PcmPlayer | null>(null);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  useEffect(() => {
    targetLangRef.current = targetLang;
  }, [targetLang]);

  useEffect(() => {
    return () => {
      void stopSession();
    };
  }, []);

  const commitActiveTurn = () => {
    const inText = liveInputRef.current.trim();
    const outText = liveOutputRef.current.trim();
    if (!inText && !outText) return;

    const langObj = TARGET_LANGUAGES.find(
      (l) => l.code === targetLangRef.current
    );
    const time = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    setTurns((prev) => [
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        inputText: inText || "(speech input)",
        outputText: outText || "(audio translated)",
        targetLanguage: langObj ? langObj.name : targetLangRef.current,
        timestamp: time,
      },
      ...prev,
    ]);

    liveInputRef.current = "";
    liveOutputRef.current = "";
    setLiveInput("");
    setLiveOutput("");
  };

  const cleanupAudioResources = async () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setInputLevel(0);

    if (processorRef.current) {
      processorRef.current.onaudioprocess = null;
      try {
        processorRef.current.disconnect();
      } catch {
        // Ignore disconnect errors
      }
      processorRef.current = null;
    }

    if (analyserRef.current) {
      try {
        analyserRef.current.disconnect();
      } catch {
        // Ignore
      }
      analyserRef.current = null;
    }

    if (mediaStreamRef.current) {
      for (const track of mediaStreamRef.current.getTracks()) {
        track.stop();
      }
      mediaStreamRef.current = null;
    }

    if (inputAudioCtxRef.current && inputAudioCtxRef.current.state !== "closed") {
      await inputAudioCtxRef.current.close();
      inputAudioCtxRef.current = null;
    }

    if (playerRef.current) {
      await playerRef.current.close();
      playerRef.current = null;
    }
  };

  const stopSession = async () => {
    commitActiveTurn();
    const ws = wsRef.current;
    wsRef.current = null;
    if (ws) {
      try {
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ type: "stop" }));
        }
        ws.close();
      } catch {
        // Ignore close errors
      }
    }
    await cleanupAudioResources();
    setStatus((prev) => (prev === "error" ? "error" : "idle"));
    setMuted(false);
  };

  const startMeterLoop = (analyser: AnalyserNode) => {
    const data = new Uint8Array(analyser.frequencyBinCount);
    const tick = () => {
      if (!analyserRef.current) return;
      analyser.getByteTimeDomainData(data);
      let sum = 0;
      for (let i = 0; i < data.length; i++) {
        const v = (data[i] - 128) / 128;
        sum += v * v;
      }
      const rms = Math.sqrt(sum / data.length);
      setInputLevel(mutedRef.current ? 0 : Math.min(100, Math.round(rms * 380)));
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  const startSession = async () => {
    setErrorMessage(null);
    liveInputRef.current = "";
    liveOutputRef.current = "";
    setLiveInput("");
    setLiveOutput("");
    setStatus("connecting");

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          sampleRate: 16000,
          echoCancellation: true,
          noiseSuppression: true,
        },
      });
      mediaStreamRef.current = stream;

      const player = new PcmPlayer();
      await player.ensureContext();
      playerRef.current = player;

      const inputCtx = new AudioContext({ sampleRate: 16000 });
      if (inputCtx.state === "suspended") {
        await inputCtx.resume();
      }
      inputAudioCtxRef.current = inputCtx;

      const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
      const params = new URLSearchParams({
        targetLanguageCode: targetLang,
        voiceName,
        echoTargetLanguage: String(echoTarget),
      });
      const wsUrl = `${protocol}//${window.location.host}/ws/translate?${params.toString()}`;
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data as string) as {
            type?: string;
            data?: string;
            text?: string;
            message?: string;
          };

          if (msg.type === "ready") {
            setStatus("live");
            const source = inputCtx.createMediaStreamSource(stream);
            const analyser = inputCtx.createAnalyser();
            analyser.fftSize = 256;
            const processor = inputCtx.createScriptProcessor(4096, 1, 1);

            source.connect(analyser);
            analyser.connect(processor);
            processor.connect(inputCtx.destination);

            analyserRef.current = analyser;
            processorRef.current = processor;
            startMeterLoop(analyser);

            processor.onaudioprocess = (audioEvent) => {
              if (
                mutedRef.current ||
                !wsRef.current ||
                wsRef.current.readyState !== WebSocket.OPEN
              ) {
                return;
              }
              const channel = audioEvent.inputBuffer.getChannelData(0);
              const base64 = float32ToInt16Base64(channel);
              wsRef.current.send(JSON.stringify({ audio: base64 }));
            };
            return;
          }

          if (msg.type === "audio" && msg.data) {
            void playerRef.current?.enqueue(msg.data);
            return;
          }

          if (msg.type === "interrupted") {
            playerRef.current?.interrupt();
            return;
          }

          if (msg.type === "inputTranscript" && msg.text) {
            liveInputRef.current += msg.text;
            setLiveInput(liveInputRef.current);
            return;
          }

          if (msg.type === "outputTranscript" && msg.text) {
            liveOutputRef.current += msg.text;
            setLiveOutput(liveOutputRef.current);
            return;
          }

          if (msg.type === "turnComplete") {
            commitActiveTurn();
            return;
          }

          if (msg.type === "error") {
            setErrorMessage(
              msg.message || "Translation session encountered an error."
            );
            setStatus("error");
            void cleanupAudioResources();
            return;
          }

          if (msg.type === "closed") {
            commitActiveTurn();
            void cleanupAudioResources();
            setStatus("idle");
          }
        } catch {
          // Ignore malformed frame
        }
      };

      ws.onerror = () => {
        setErrorMessage(
          "WebSocket connection to the translation bridge failed. Please try again."
        );
        setStatus("error");
        void cleanupAudioResources();
      };

      ws.onclose = () => {
        if (wsRef.current === ws) {
          wsRef.current = null;
          commitActiveTurn();
          void cleanupAudioResources();
          setStatus((prev) => (prev === "error" ? "error" : "idle"));
        }
      };
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Microphone access was denied or unavailable.";
      setErrorMessage(msg);
      setStatus("error");
      await cleanupAudioResources();
    }
  };

  const handleCopyTurn = async (turn: TranscriptTurn) => {
    try {
      await navigator.clipboard.writeText(turn.outputText);
      setCopiedId(turn.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const selectedLanguage = TARGET_LANGUAGES.find((l) => l.code === targetLang);
  const isStreaming = status === "live" || status === "connecting";

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl shadow-[0_1px_2px_rgba(15,23,42,0.03),0_8px_24px_rgba(15,23,42,0.03)] overflow-hidden">
      {/* Top Studio Header */}
      <div className="p-6 md:p-8 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="flex items-center gap-2.5 text-xs font-medium text-slate-600">
            <Languages className="w-4 h-4 text-[#0C3559] shrink-0" />
            <span>Speech-to-Speech Interpreter</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span
              className={`tabular-nums font-semibold ${
                status === "live"
                  ? "text-emerald-700"
                  : status === "connecting"
                    ? "text-blue-700"
                    : status === "error"
                      ? "text-red-700"
                      : "text-slate-500"
              }`}
            >
              {status === "idle" && "Standby"}
              {status === "connecting" && "Connecting"}
              {status === "live" && "Live Audio Active"}
              {status === "error" && "Connection Error"}
            </span>
          </div>
          <h3 className="text-xl md:text-2xl font-semibold text-slate-900 tracking-tight">
            Speak naturally and hear instant voice translation
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Streams 16 kHz microphone audio over a WebSocket bridge and plays
            back 24 kHz translated speech in{" "}
            <span className="font-semibold text-slate-900">
              {selectedLanguage?.name ?? targetLang}
            </span>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {!isStreaming ? (
            <button
              type="button"
              onClick={() => void startSession()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0C3559] hover:bg-[#124675] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <Mic className="w-4 h-4" />
              <span>Start Live Translation</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                disabled={status !== "live"}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
              >
                {muted ? (
                  <>
                    <MicOff className="w-4 h-4 text-amber-600" />
                    <span>Unmute Mic</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4 text-emerald-700" />
                    <span>Mute Mic</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => void stopSession()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Square className="w-4 h-4" />
                <span>Stop Session</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Settings & Audio Input Meter */}
      <div className="px-6 md:px-8 py-4 bg-slate-50/70 border-b border-slate-200 flex flex-wrap items-center justify-between gap-5">
        <div className="flex flex-wrap items-center gap-5">
          <label className="flex items-center gap-2.5 text-sm text-slate-700">
            <span className="font-medium text-slate-600 whitespace-nowrap">
              Target language
            </span>
            <select
              value={targetLang}
              disabled={isStreaming}
              onChange={(e) => setTargetLang(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0C3559]/30 disabled:opacity-60"
            >
              {TARGET_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name} ({lang.nativeName})
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-2.5 text-sm text-slate-700">
            <span className="font-medium text-slate-600 whitespace-nowrap">
              Voice
            </span>
            <select
              value={voiceName}
              disabled={isStreaming}
              onChange={(e) => setVoiceName(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0C3559]/30 disabled:opacity-60"
            >
              {PRESET_VOICES.map((voice) => (
                <option key={voice.id || "auto"} value={voice.id}>
                  {voice.label}
                </option>
              ))}
            </select>
          </label>

          <label className="inline-flex items-center gap-2 text-sm text-slate-600 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={echoTarget}
              disabled={isStreaming}
              onChange={(e) => setEchoTarget(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-[#0C3559] focus:ring-[#0C3559] disabled:opacity-60"
            />
            <span>Echo target-language speech</span>
          </label>
        </div>

        <div className="flex items-center gap-3 min-w-[190px]">
          <Volume2 className="w-4 h-4 text-slate-400 shrink-0" />
          <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#0C3559] transition-[width] duration-75"
              style={{ width: `${inputLevel}%` }}
            />
          </div>
          <span className="font-mono text-xs text-slate-500 tabular-nums w-9 text-right">
            {inputLevel}%
          </span>
        </div>
      </div>

      {/* Error Alert */}
      {errorMessage && (
        <div
          role="alert"
          className="mx-6 md:mx-8 mt-6 p-4 rounded-lg border border-red-200 bg-red-50 text-red-800 text-sm flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Split Live Transcript Stream (no nested card borders, clean hairline divider) */}
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200">
        <div className="p-6 md:p-8 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-semibold text-slate-800">
              Spoken Input Transcript
            </span>
            <span className="font-mono tabular-nums">16 kHz PCM</span>
          </div>
          <div className="min-h-[120px] text-[15px] text-slate-700 leading-relaxed">
            {liveInput ? (
              liveInput
            ) : (
              <span className="text-slate-400">
                {status === "live"
                  ? "Listening for speech..."
                  : "Start a session and speak into your microphone."}
              </span>
            )}
          </div>
        </div>

        <div className="p-6 md:p-8 space-y-3 bg-slate-50/40">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-semibold text-slate-800">
              Translated Output ({selectedLanguage?.name ?? targetLang})
            </span>
            <span className="font-mono tabular-nums">24 kHz Audio</span>
          </div>
          <div className="min-h-[120px] text-[15px] text-slate-900 leading-relaxed">
            {liveOutput ? (
              liveOutput
            ) : (
              <span className="text-slate-400">
                {status === "live"
                  ? "Translated speech and text will stream here..."
                  : "Translated audio playback and transcript appear here."}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Completed Turn Log */}
      {turns.length > 0 && (
        <div className="border-t border-slate-200 px-6 md:px-8 py-6 bg-slate-50/50">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-semibold text-slate-900 tabular-nums">
              Completed Turns ({turns.length})
            </h4>
            <button
              type="button"
              onClick={() => setTurns([])}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear History</span>
            </button>
          </div>

          <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white">
            {turns.map((turn) => (
              <div
                key={turn.id}
                className="p-4 md:px-5 grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-4 items-start text-sm"
              >
                <div>
                  <div className="text-xs text-slate-500 mb-1 tabular-nums">
                    Input · {turn.timestamp}
                  </div>
                  <p className="text-slate-700 leading-relaxed">
                    {turn.inputText}
                  </p>
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-1">
                    {turn.targetLanguage}
                  </div>
                  <p className="text-slate-900 font-medium leading-relaxed">
                    {turn.outputText}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopyTurn(turn)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-slate-200 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedId === turn.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
