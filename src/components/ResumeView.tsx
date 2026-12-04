import { useEffect, useRef, useState } from "react";
import { Mail, Phone, MapPin, Github, Linkedin, Printer, Upload, X } from "lucide-react";
import { PROFILE, PROJECTS, RESUME_SKILL_GROUPS } from "../data/portfolio";

const PHOTO_STORAGE_KEY = "serah_john_resume_photo_v1";

interface ResumeViewProps {
  photoDataUrl: string | null;
  onPhotoChange: (dataUrl: string | null) => void;
}

export function ResumeView({ photoDataUrl, onPhotoChange }: ResumeViewProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(PHOTO_STORAGE_KEY);
      if (saved && !photoDataUrl) {
        onPhotoChange(saved);
      }
    } catch {
      // Ignore storage access errors
    }
  }, [photoDataUrl, onPhotoChange]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setUploadError("Please select a valid image file (JPG, PNG, or WebP).");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result;
      if (typeof result === "string") {
        onPhotoChange(result);
        try {
          localStorage.setItem(PHOTO_STORAGE_KEY, result);
        } catch {
          // Storage full; keep in memory for current session
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    onPhotoChange(null);
    try {
      localStorage.removeItem(PHOTO_STORAGE_KEY);
    } catch {
      // Ignore
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-6">
      {/* Toolbar hidden during PDF print */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4 bg-[#0F182A] border border-slate-800 rounded-xl px-6 py-4">
        <div className="space-y-0.5">
          <h3 className="text-base font-semibold text-white">
            Printable A4 Resume
          </h3>
          <p className="text-xs text-slate-400">
            Add your headshot to the circular sidebar frame and export a clean
            single-page PDF.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 bg-[#152238] hover:bg-[#1B2B47] text-slate-100 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>{photoDataUrl ? "Change Photo" : "Upload Headshot"}</span>
          </button>

          {photoDataUrl && (
            <button
              type="button"
              onClick={handleRemovePhoto}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-700 text-slate-300 hover:text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-400 hover:bg-sky-300 text-slate-950 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Save as PDF</span>
          </button>
        </div>
      </div>

      {uploadError && (
        <p className="no-print text-xs text-red-200 bg-red-950/60 border border-red-400/40 rounded-lg px-4 py-2.5">
          {uploadError}
        </p>
      )}

      {/* A4 Drafting Desk Framing (collapses away on print) */}
      <div className="bg-[#0B1220] border border-slate-800 rounded-2xl p-4 sm:p-8 overflow-x-auto print:bg-transparent print:border-0 print:p-0 print:overflow-visible">
        <div className="print-only-resume mx-auto w-[210mm] min-h-[297mm] bg-white grid grid-cols-[33%_67%] shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
          {/* LEFT NAVY SIDEBAR */}
          <aside className="bg-[#0C3559] text-white px-6 py-8 flex flex-col gap-6">
            {/* Circular Headshot */}
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Click to upload your headshot"
                className="w-32 h-32 rounded-full border-[3px] border-white bg-[#174873] overflow-hidden flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                {photoDataUrl ? (
                  <img
                    src={photoDataUrl}
                    alt={PROFILE.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[center_15%]"
                  />
                ) : (
                  <span className="font-mono text-2xl font-semibold tracking-tight text-sky-200">
                    &lt;sj/&gt;
                  </span>
                )}
              </button>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-[13px] font-bold tracking-wider uppercase border-b border-white/30 pb-1.5 mb-3">
                Contact
              </h4>
              <ul className="space-y-2.5 text-[11.5px] leading-snug break-words">
                <li className="flex items-start gap-2.5">
                  <Mail className="w-3.5 h-3.5 text-sky-300 mt-0.5 shrink-0" />
                  <a href={`mailto:${PROFILE.email}`} className="hover:underline">
                    {PROFILE.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="w-3.5 h-3.5 text-sky-300 mt-0.5 shrink-0" />
                  <a href={PROFILE.phoneHref} className="tabular-nums hover:underline">
                    {PROFILE.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-3.5 h-3.5 text-sky-300 mt-0.5 shrink-0" />
                  <span>{PROFILE.location}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Github className="w-3.5 h-3.5 text-sky-300 mt-0.5 shrink-0" />
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline"
                  >
                    {PROFILE.githubDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Linkedin className="w-3.5 h-3.5 text-sky-300 mt-0.5 shrink-0" />
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline"
                  >
                    {PROFILE.linkedinDisplay}
                  </a>
                </li>
              </ul>
            </div>

            {/* Skills */}
            <div>
              <h4 className="text-[13px] font-bold tracking-wider uppercase border-b border-white/30 pb-1.5 mb-3">
                Skills
              </h4>
              <div className="space-y-3">
                {RESUME_SKILL_GROUPS.map((group) => (
                  <div key={group.category}>
                    <div className="text-[10.5px] font-semibold uppercase tracking-wider text-sky-300 mb-1">
                      {group.category}
                    </div>
                    <ul className="space-y-0.5 text-[11.5px] leading-snug text-white/95">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="text-sky-300 mt-[1px]"
                          >
                            •
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div>
              <h4 className="text-[13px] font-bold tracking-wider uppercase border-b border-white/30 pb-1.5 mb-3">
                Languages
              </h4>
              <div className="flex items-center justify-between text-[11.5px]">
                <span>English</span>
                <span className="text-sky-300 font-medium">Fluent</span>
              </div>
            </div>
          </aside>

          {/* RIGHT MAIN COLUMN */}
          <div className="p-8 flex flex-col gap-5 text-slate-800">
            {/* Header Box */}
            <div className="bg-slate-100 py-6 px-4 text-center">
              <h2 className="text-2xl font-bold tracking-widest text-slate-900 uppercase">
                {PROFILE.name}
              </h2>
              <div className="w-2/3 h-px bg-slate-300 mx-auto my-2" />
              <p className="text-xs font-semibold tracking-[0.14em] text-slate-600 uppercase">
                {PROFILE.role}
              </p>
            </div>

            {/* Summary */}
            <section>
              <h3 className="text-[13px] font-bold text-[#0C3559] uppercase tracking-wider border-b border-slate-300 pb-1 mb-2.5">
                Summary
              </h3>
              <p className="text-[11.6px] leading-relaxed text-slate-700">
                {PROFILE.summary}
              </p>
            </section>

            {/* Key Projects */}
            <section>
              <h3 className="text-[13px] font-bold text-[#0C3559] uppercase tracking-wider border-b border-slate-300 pb-1 mb-3">
                Key Projects
              </h3>
              <div className="space-y-3.5">
                {PROJECTS.map((project) => (
                  <div key={project.index}>
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <span className="text-[12.2px] font-bold text-slate-900">
                        {project.title} — {project.subtitle}
                      </span>
                      <span className="text-[10.8px] font-semibold text-[#0C3559] whitespace-nowrap">
                        {project.stack.join(" · ")}
                      </span>
                    </div>
                    <ul className="list-disc pl-4 space-y-1 text-[11.3px] leading-snug text-slate-700">
                      {project.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Education & Training */}
            <section>
              <h3 className="text-[13px] font-bold text-[#0C3559] uppercase tracking-wider border-b border-slate-300 pb-1 mb-2.5">
                Education &amp; Training
              </h3>
              <div>
                <div className="flex items-baseline justify-between gap-2 mb-0.5">
                  <span className="text-[12.2px] font-bold text-slate-900">
                    {PROFILE.trainingTitle}
                  </span>
                  <span className="text-[10.8px] font-semibold text-[#0C3559] tabular-nums">
                    {PROFILE.trainingYear}
                  </span>
                </div>
                <div className="text-[11.2px] font-semibold text-slate-600 mb-1">
                  {PROFILE.trainingOrg}
                </div>
                <ul className="list-disc pl-4 text-[11.3px] leading-snug text-slate-700">
                  <li>{PROFILE.trainingSummary}</li>
                </ul>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
