import { useState } from "react";
import { ArrowUpRight, Check, Copy, Menu, X } from "lucide-react";
import { LiveTranslator } from "./components/LiveTranslator";
import { ResumeView } from "./components/ResumeView";
import {
  LEARNING_PILLARS,
  PROFILE,
  PROJECTS,
  SKILL_FILTERS,
} from "./data/portfolio";

export default function App() {
  const [selectedSkill, setSelectedSkill] = useState("All");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);

  const activeFilter =
    SKILL_FILTERS.find((item) => item.id === selectedSkill) ?? SKILL_FILTERS[0];

  const visibleProjects =
    selectedSkill === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.skillTags.includes(selectedSkill));

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAFAFA] text-slate-900">
      {/* 3-ZONE TOP BAR CONTRACT */}
      <header className="no-print sticky top-0 z-40 bg-[#FAFAFA]/92 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Serah John
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href="#work"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Work
            </a>
            <a
              href="#about"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#translate"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Live Translate
            </a>
            <a
              href="#resume"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Resume
            </a>
            <a
              href="#contact"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: Single primary action + mobile menu button */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#resume"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-[#0C3559] hover:bg-[#124675] text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0"
            >
              View Resume
            </a>
            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 bg-white text-slate-700 cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile"
            className="md:hidden border-t border-slate-200 bg-white px-5 py-4 flex flex-col gap-3 text-sm font-medium text-slate-700"
          >
            <a
              href="#work"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5"
            >
              Work
            </a>
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5"
            >
              About
            </a>
            <a
              href="#translate"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5"
            >
              Live Translate
            </a>
            <a
              href="#resume"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5"
            >
              Resume
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5"
            >
              Contact
            </a>
          </nav>
        )}
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="no-print max-w-6xl mx-auto px-5 md:px-8 pt-14 pb-16 md:pt-20 md:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="text-sm text-slate-600 font-medium">
                <span>{PROFILE.name}</span>
                <span aria-hidden="true" className="mx-2 text-slate-300">
                  ·
                </span>
                <span>{PROFILE.role}</span>
                <span aria-hidden="true" className="mx-2 text-slate-300">
                  ·
                </span>
                <span>{PROFILE.location}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12] text-balance">
                Real projects. Clean architecture. Tested code.
              </h1>

              <p className="text-base md:text-lg text-slate-600 max-w-xl leading-relaxed">
                Backend Developer building modular CLI tools, RESTful services,
                and text-processing pipelines in{" "}
                <span className="font-semibold text-slate-900">Go</span> and{" "}
                <span className="font-semibold text-slate-900">Python</span>,
                with automated testing using{" "}
                <code className="font-mono text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  pytest
                </code>{" "}
                and{" "}
                <code className="font-mono text-sm bg-slate-100 px-1.5 py-0.5 rounded">
                  unittest.mock
                </code>
                .
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="#work"
                  className="inline-flex items-center px-5 py-2.5 rounded-lg bg-[#0C3559] hover:bg-[#124675] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  Explore Projects
                </a>
                <a
                  href="#translate"
                  className="inline-flex items-center px-5 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  Try Live Translation
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex">
              <div className="w-full rounded-xl bg-[#0C3559] text-slate-100 p-6 md:p-7 flex flex-col justify-between border border-[#144775]">
                <div className="flex items-center justify-between border-b border-white/15 pb-3 mb-4 font-mono text-xs text-sky-200">
                  <span>about-me.json</span>
                  <span>Benue, Nigeria</span>
                </div>
                <pre className="font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto text-slate-100">
{`{
  "name": "Serah John",
  "role": "Backend Developer",
  "location": "Benue, Nigeria",
  "training": "Learn2Earn (Go & Python, 2026)",
  "focus": [
    "Modular CLI & API architecture",
    "Go & Python backend systems",
    "pytest & unittest.mock testing"
  ]
}`}
                </pre>
                <div className="mt-5 pt-3 border-t border-white/15 flex items-center justify-between text-xs text-sky-200">
                  <span>4 shipped engineering projects</span>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-white hover:underline"
                  >
                    <span>{PROFILE.githubDisplay}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SELECTED WORK & SKILL FILTER */}
        <section
          id="work"
          className="no-print border-t border-slate-200 bg-white py-16 md:py-20"
        >
          <div className="max-w-6xl mx-auto px-5 md:px-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <p className="text-sm font-medium text-blue-700">
                  Selected Work
                </p>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 text-balance">
                  Four engineering projects built from first principles
                </h2>
              </div>
              <p className="text-sm text-slate-600 tabular-nums">
                Showing {visibleProjects.length} of {PROJECTS.length} projects
              </p>
            </div>

            {/* Interactive Skill Filter Control */}
            <div className="space-y-3">
              <div
                role="group"
                aria-label="Filter projects by skill"
                className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-xl w-fit max-w-full"
              >
                {SKILL_FILTERS.map((filter) => {
                  const isActive = selectedSkill === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      onClick={() => setSelectedSkill(filter.id)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? "bg-white text-slate-900 shadow-xs"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
              <p className="text-sm text-slate-600">{activeFilter.description}</p>
            </div>

            {/* Project Grid (Zero Static Pills) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {visibleProjects.map((project) => (
                <article
                  key={project.index}
                  className="bg-[#FAFAFA] border border-slate-200 rounded-xl p-6 md:p-7 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                      <span className="font-mono font-medium text-slate-700 tabular-nums">
                        {project.index} · {project.stack.join(" · ")}
                      </span>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-slate-700 hover:text-blue-700 whitespace-nowrap shrink-0"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-slate-900">
                        {project.title}
                      </h3>
                      <p className="text-sm font-medium text-slate-600 mt-0.5">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-sm text-slate-700 leading-relaxed">
                      <span className="font-semibold text-slate-900">
                        My role:{" "}
                      </span>
                      {project.role}
                    </p>

                    <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600 leading-relaxed">
                      {project.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT & LEARNING */}
        <section
          id="about"
          className="no-print border-t border-slate-200 py-16 md:py-20"
        >
          <div className="max-w-6xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-blue-700">About</p>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 text-balance">
                  Engineering grounded in clarity, testing, and first principles
                </h2>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-20 h-20 rounded-full border-2 border-[#0C3559] bg-[#0C3559] text-sky-200 flex items-center justify-center shrink-0 overflow-hidden">
                  {photoDataUrl ? (
                    <img
                      src={photoDataUrl}
                      alt={PROFILE.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-[center_15%]"
                    />
                  ) : (
                    <span className="font-mono text-lg font-semibold">
                      &lt;sj/&gt;
                    </span>
                  )}
                </div>

                <div className="space-y-3 text-sm md:text-base text-slate-600 leading-relaxed">
                  <p>
                    I am{" "}
                    <span className="font-semibold text-slate-900">
                      {PROFILE.name}
                    </span>
                    , a Backend Developer based in {PROFILE.location}.
                  </p>
                  <p>
                    I completed project-based software engineering training on
                    the Go and Python track at{" "}
                    <span className="font-semibold text-slate-900">
                      Learn2Earn (2026)
                    </span>
                    , where a project only counts when it is clean, tested, and
                    working.
                  </p>
                  <p>
                    I focus on separation of concerns, strict input and error
                    handling, explaining architecture clearly in plain English,
                    and verifying edge cases with{" "}
                    <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">
                      pytest
                    </code>{" "}
                    and{" "}
                    <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">
                      unittest.mock
                    </code>
                    .
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
                {LEARNING_PILLARS.map((item) => (
                  <div key={item.index} className="p-5 flex gap-4">
                    <span className="font-mono text-sm font-semibold text-blue-700 tabular-nums shrink-0">
                      {item.index}.
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-base font-semibold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* LIVE SPEECH-TO-SPEECH TRANSLATION */}
        <section
          id="translate"
          className="no-print border-t border-slate-200 bg-white py-16 md:py-20"
        >
          <div className="max-w-6xl mx-auto px-5 md:px-8 space-y-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-sm font-medium text-blue-700">
                Live Translation
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 text-balance">
                Interactive Speech-to-Speech Interpreter
              </h2>
              <p className="text-sm md:text-base text-slate-600">
                Built for global technical interviews and multilingual
                collaborations. Choose a target language, speak into your
                microphone, and hear real-time translated voice output.
              </p>
            </div>

            <LiveTranslator />
          </div>
        </section>

        {/* PRINTABLE RESUME SECTION */}
        <section
          id="resume"
          className="border-t border-slate-200 py-16 md:py-20 print:border-0 print:py-0"
        >
          <div className="max-w-6xl mx-auto px-5 md:px-8 space-y-6 print:max-w-none print:px-0 print:space-y-0">
            <div className="no-print space-y-2 max-w-2xl">
              <p className="text-sm font-medium text-blue-700">Resume</p>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 text-balance">
                Two-Column Resume &amp; PDF Export
              </h2>
            </div>

            <ResumeView
              photoDataUrl={photoDataUrl}
              onPhotoChange={setPhotoDataUrl}
            />
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section
          id="contact"
          className="no-print border-t border-slate-200 bg-white py-16 md:py-20"
        >
          <div className="max-w-6xl mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            <div className="md:col-span-5 space-y-3">
              <p className="text-sm font-medium text-blue-700">Contact</p>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 text-balance">
                Open to Backend Developer roles and engineering collaborations
              </h2>
              <p className="text-sm md:text-base text-slate-600">
                Based in {PROFILE.location}. Available for internships, junior
                backend engineering roles, and team builds in Go and Python.
              </p>
            </div>

            <div className="md:col-span-7 bg-[#FAFAFA] border border-slate-200 rounded-xl divide-y divide-slate-200">
              <div className="p-4 sm:px-6 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-xs text-slate-500">Email</div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm font-medium text-slate-900 hover:text-blue-700 break-all"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopyEmail()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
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

              <a
                href={PROFILE.phoneHref}
                className="p-4 sm:px-6 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
              >
                <div>
                  <div className="text-xs text-slate-500">Phone</div>
                  <div className="text-sm font-medium text-slate-900 tabular-nums">
                    {PROFILE.phoneDisplay}
                  </div>
                </div>
                <span className="text-xs font-medium text-slate-600">Call</span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="p-4 sm:px-6 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
              >
                <div>
                  <div className="text-xs text-slate-500">GitHub</div>
                  <div className="text-sm font-medium text-slate-900">
                    {PROFILE.githubDisplay}
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500 shrink-0" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="p-4 sm:px-6 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
              >
                <div className="min-w-0">
                  <div className="text-xs text-slate-500">LinkedIn</div>
                  <div className="text-sm font-medium text-slate-900 truncate">
                    {PROFILE.linkedinDisplay}
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-500 shrink-0" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="no-print border-t border-slate-200 py-8">
        <div className="max-w-6xl mx-auto px-5 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            © 2026 {PROFILE.name} · {PROFILE.location}
          </span>
          <div className="flex items-center gap-5">
            <a href="#work" className="hover:text-slate-900">
              Work
            </a>
            <a href="#translate" className="hover:text-slate-900">
              Live Translate
            </a>
            <a href="#resume" className="hover:text-slate-900">
              Resume
            </a>
            <a href="#contact" className="hover:text-slate-900">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
