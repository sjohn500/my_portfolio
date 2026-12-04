import { useState } from "react";
import { motion, MotionConfig } from "motion/react";
import { ArrowUpRight, Check, Copy, Menu, X } from "lucide-react";
import { LiveTranslator } from "./components/LiveTranslator";
import { ResumeView } from "./components/ResumeView";
import {
  LEARNING_PILLARS,
  PROFILE,
  PROJECTS,
  SKILL_FILTERS,
} from "./data/portfolio";

const HERO_CREDENTIALS = [
  { label: "Core Languages", value: "Python & Go" },
  { label: "Testing Practice", value: "pytest & unittest.mock" },
  { label: "Engineering Track", value: "Learn2Earn · 2026" },
  { label: "Location", value: "Benue, Nigeria" },
];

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
    <MotionConfig reducedMotion="user">
    <div id="top" className="min-h-screen bg-[#FAFAFA] text-slate-900">
      {/* 3-ZONE TOP BAR CONTRACT */}
      <header className="no-print sticky top-0 z-40 bg-[#FAFAFA]/92 backdrop-blur-md border-b border-slate-200/80">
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
            className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600"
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

          {/* Zone 3: Single primary action + mobile menu toggle */}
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
        <section className="no-print max-w-6xl mx-auto px-5 md:px-8 pt-14 pb-12 md:pt-20 md:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 lg:items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-xl sm:text-2xl font-semibold text-[#0C3559] tracking-tight"
              >
                Hi, I&apos;m Serah John.
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="text-4xl sm:text-5xl lg:text-[50px] font-bold tracking-tight text-slate-900 leading-[1.1] text-balance"
              >
                Real projects. Clean architecture. Tested code.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.16,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="text-base md:text-[17px] text-slate-600 max-w-xl leading-relaxed"
              >
                I&apos;m a {PROFILE.role} in {PROFILE.location} building modular
                CLI tools, RESTful services, and text-processing pipelines in{" "}
                <span className="font-semibold text-slate-900">Go</span> and{" "}
                <span className="font-semibold text-slate-900">Python</span>,
                verified from first principles with{" "}
                <code className="font-mono text-sm bg-slate-100 text-slate-800 px-1.5 py-0.5 rounded">
                  pytest
                </code>{" "}
                and{" "}
                <code className="font-mono text-sm bg-slate-100 text-slate-800 px-1.5 py-0.5 rounded">
                  unittest.mock
                </code>
                .
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 0.24,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-wrap items-center gap-3.5 pt-1"
              >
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
                  Open Live Translator
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.14,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="lg:col-span-5 flex"
            >
              <div className="w-full rounded-2xl bg-white border border-slate-200/90 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_12px_32px_rgba(12,53,89,0.06)] flex flex-col justify-between overflow-hidden">
                <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between font-mono text-xs text-slate-500">
                  <span className="font-medium text-slate-700">
                    profile.json
                  </span>
                  <span>{PROFILE.location}</span>
                </div>
                <pre className="p-6 font-mono text-xs sm:text-[13px] leading-[1.7] overflow-x-auto text-slate-800 flex-1 flex items-center">
                  <code>
                    <span className="text-slate-400">{"{\n"}</span>
                    {"  "}
                    <span className="text-[#0C3559] font-semibold">"name"</span>
                    {": "}
                    <span className="text-sky-700">"Serah John"</span>
                    {",\n  "}
                    <span className="text-[#0C3559] font-semibold">"role"</span>
                    {": "}
                    <span className="text-sky-700">"Backend Developer"</span>
                    {",\n  "}
                    <span className="text-[#0C3559] font-semibold">"training"</span>
                    {": "}
                    <span className="text-sky-700">
                      "Learn2Earn (2026)"
                    </span>
                    {",\n  "}
                    <span className="text-[#0C3559] font-semibold">"stack"</span>
                    {": ["}
                    <span className="text-sky-700">"Python"</span>
                    {", "}
                    <span className="text-sky-700">"Go"</span>
                    {", "}
                    <span className="text-sky-700">"PostgreSQL"</span>
                    {"],\n  "}
                    <span className="text-[#0C3559] font-semibold">"testing"</span>
                    {": ["}
                    <span className="text-sky-700">"pytest"</span>
                    {", "}
                    <span className="text-sky-700">"unittest.mock"</span>
                    {"]\n"}
                    <span className="text-slate-400">{"}"}</span>
                  </code>
                </pre>
                <div className="px-5 py-3.5 bg-slate-50/70 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
                  <span className="tabular-nums">4 shipped projects</span>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#0C3559] hover:underline"
                  >
                    <span>{PROFILE.githubDisplay}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* 4-column Architectural Credential Strip */}
          <div className="mt-12 md:mt-14 border-y border-slate-200 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            {HERO_CREDENTIALS.map((item) => (
              <div key={item.label} className="py-5 lg:px-6 first:lg:pl-0">
                <div className="text-xs text-slate-500">{item.label}</div>
                <div className="text-sm font-semibold text-slate-900 mt-1 tabular-nums">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SELECTED WORK & SKILL FILTER */}
        <section
          id="work"
          className="no-print border-t border-slate-200 bg-white py-16 md:py-24"
        >
          <div className="max-w-6xl mx-auto px-5 md:px-8 space-y-9">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <p className="text-sm font-medium text-[#0C3559]">
                  Selected Work
                </p>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 text-balance">
                  Engineering projects built from first principles
                </h2>
              </div>
              <p className="text-sm text-slate-500 tabular-nums">
                Showing {visibleProjects.length} of {PROJECTS.length} projects
              </p>
            </div>

            {/* Underline Tab Skill Filter (Zero Pill Clutter) */}
            <div className="space-y-4">
              <div
                role="group"
                aria-label="Filter projects by skill"
                className="flex items-center gap-6 border-b border-slate-200 overflow-x-auto"
              >
                {SKILL_FILTERS.map((filter) => {
                  const isActive = selectedSkill === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      onClick={() => setSelectedSkill(filter.id)}
                      className={`pb-3 text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 -mb-px ${
                        isActive
                          ? "border-[#0C3559] text-slate-900 font-semibold"
                          : "border-transparent text-slate-500 hover:text-slate-900 font-medium"
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
              <p className="text-sm text-slate-600">{activeFilter.description}</p>
            </div>

            {/* Project Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {visibleProjects.map((project) => (
                <article
                  key={project.index}
                  className="bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-7 md:p-8 flex flex-col justify-between gap-6 transition-colors duration-150"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                      <span className="font-mono font-medium text-slate-600 tabular-nums">
                        {project.index} · {project.stack.join(" · ")}
                      </span>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-slate-700 hover:text-[#0C3559] whitespace-nowrap shrink-0"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 tracking-tight">
                        {project.title}
                      </h3>
                      <p className="text-sm font-medium text-slate-500 mt-1">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-sm text-slate-700 leading-relaxed">
                      <span className="font-semibold text-slate-900">
                        Role:{" "}
                      </span>
                      {project.role}
                    </p>

                    <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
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
          className="no-print border-t border-slate-200 py-16 md:py-24"
        >
          <div className="max-w-6xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-[#0C3559]">About</p>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 text-balance">
                  Engineering grounded in clarity, testing, and first principles
                </h2>
              </div>

              <div className="flex items-start gap-5 pt-1">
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

                <div className="space-y-3.5 text-[15px] text-slate-600 leading-relaxed">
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
                    , where work only counts when it is clean, tested, and
                    verified.
                  </p>
                  <p>
                    I focus on separation of concerns, strict input and error
                    handling, explaining architecture clearly in plain English,
                    and verifying edge cases with{" "}
                    <code className="font-mono text-xs bg-slate-100 text-slate-800 px-1.5 py-0.5 rounded">
                      pytest
                    </code>{" "}
                    and{" "}
                    <code className="font-mono text-xs bg-slate-100 text-slate-800 px-1.5 py-0.5 rounded">
                      unittest.mock
                    </code>
                    .
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-200">
                {LEARNING_PILLARS.map((item) => (
                  <div key={item.index} className="p-6 flex gap-4">
                    <span className="font-mono text-sm font-semibold text-[#0C3559] tabular-nums shrink-0 pt-0.5">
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
          className="no-print border-t border-slate-200 bg-white py-16 md:py-24"
        >
          <div className="max-w-6xl mx-auto px-5 md:px-8 space-y-8">
            <div className="space-y-2 max-w-2xl">
              <p className="text-sm font-medium text-[#0C3559]">
                Live Translation
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 text-balance">
                Interactive Speech-to-Speech Interpreter
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed">
                Designed for global interviews and multilingual engineering
                discussions. Choose a target language, speak into your
                microphone, and hear real-time translated voice output.
              </p>
            </div>

            <LiveTranslator />
          </div>
        </section>

        {/* PRINTABLE RESUME SECTION */}
        <section
          id="resume"
          className="border-t border-slate-200 py-16 md:py-24 print:border-0 print:py-0"
        >
          <div className="max-w-6xl mx-auto px-5 md:px-8 space-y-8 print:max-w-none print:px-0 print:space-y-0">
            <div className="no-print space-y-2 max-w-2xl">
              <p className="text-sm font-medium text-[#0C3559]">Resume</p>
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
          className="no-print border-t border-slate-200 bg-white py-16 md:py-24"
        >
          <div className="max-w-6xl mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-5 space-y-3">
              <p className="text-sm font-medium text-[#0C3559]">Contact</p>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 text-balance">
                Open to Backend Developer roles and collaborations
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed">
                Based in {PROFILE.location}. Available for internships, junior
                backend engineering positions, and collaborative builds in Go
                and Python.
              </p>
            </div>

            <div className="md:col-span-7 bg-[#FAFAFA] border border-slate-200 rounded-2xl divide-y divide-slate-200 overflow-hidden">
              <div className="p-5 sm:px-6 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-xs text-slate-500">Email</div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm font-medium text-slate-900 hover:text-[#0C3559] break-all"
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
                className="p-5 sm:px-6 flex items-center justify-between gap-4 hover:bg-white transition-colors"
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
                className="p-5 sm:px-6 flex items-center justify-between gap-4 hover:bg-white transition-colors"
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
                className="p-5 sm:px-6 flex items-center justify-between gap-4 hover:bg-white transition-colors"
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
          <div className="flex items-center gap-6">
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
    </MotionConfig>
  );
}
