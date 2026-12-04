import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { ArrowUpRight, Check, Copy, Menu, X } from "lucide-react";
import { LiveTranslator } from "./components/LiveTranslator";
import { ResumeView } from "./components/ResumeView";
import {
  LEARNING_PILLARS,
  PROFILE,
  PROJECTS,
  SKILL_FILTERS,
} from "./data/portfolio";

const DESK_HERO_IMAGE =
  "/assets/aistudio/Premium_Photo___Modern_black_office_desk_with_office_supplies_and_copy_space_for_presentation__a598d632.jpeg";
const CIRCUIT_WALLPAPER_IMAGE = "/assets/aistudio/__6a2022e8.jpeg";

const HERO_MOVING_WORDS = [
  "modular CLI tools",
  "tested RESTful APIs",
  "Go & Python systems",
  "clean backend logic",
];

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
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % HERO_MOVING_WORDS.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, []);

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
    <div id="top" className="min-h-screen bg-[#080E1A] text-slate-100">
      {/* 3-ZONE TOP BAR CONTRACT */}
      <header className="no-print sticky top-0 z-40 bg-[#080E1A]/90 backdrop-blur-md border-b border-slate-800/90">
        <div className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            Serah John
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300"
          >
            <a
              href="#work"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Work
            </a>
            <a
              href="#about"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#translate"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Live Translate
            </a>
            <a
              href="#resume"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Resume
            </a>
            <a
              href="#contact"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: Single primary action + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#resume"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-[#0C3559] hover:bg-[#134B7D] border border-sky-400/25 text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0"
            >
              View Resume
            </a>
            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-700 bg-[#0F182A] text-slate-200 cursor-pointer"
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
            className="md:hidden border-t border-slate-800 bg-[#0B1220] px-5 py-4 flex flex-col gap-3 text-sm font-medium text-slate-200"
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
        {/* HERO SECTION WITH ANIMATED DESK BACKDROP & MOVING WORDS */}
        <section className="no-print">
          <div className="relative overflow-hidden bg-[#0B0F17] text-white">
            <img
              src={DESK_HERO_IMAGE}
              alt="Minimalist dark workspace desk with keyboard, glasses, coffee cup, and notebook"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-75"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#070B12]/92 via-[#070B12]/62 to-[#070B12]/45"
            />

            <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-8 pt-16 pb-16 md:pt-24 md:pb-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 lg:items-stretch">
                <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="text-sm text-slate-300 font-medium"
                  >
                    <span className="text-white">{PROFILE.name}</span>
                    <span aria-hidden="true" className="mx-2 text-slate-500">
                      ·
                    </span>
                    <span>{PROFILE.role}</span>
                    <span aria-hidden="true" className="mx-2 text-slate-500">
                      ·
                    </span>
                    <span>{PROFILE.location}</span>
                  </motion.div>

                  <h1 className="text-4xl sm:text-5xl lg:text-[48px] font-bold tracking-tight text-white leading-[1.15]">
                    <span className="block">I&apos;m Serah John, building</span>
                    <span className="relative block min-h-[2.3em] sm:min-h-[1.25em] text-sky-300">
                      <AnimatePresence initial={false}>
                        <motion.span
                          key={HERO_MOVING_WORDS[wordIndex]}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{
                            duration: 0.85,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="absolute inset-x-0 top-0 block"
                        >
                          {HERO_MOVING_WORDS[wordIndex]}.
                        </motion.span>
                      </AnimatePresence>
                    </span>
                  </h1>

                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.12,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="text-base md:text-[17px] text-slate-200 max-w-xl leading-relaxed"
                  >
                    Backend Developer engineering reliable CLI tools, RESTful
                    APIs, and text-processing pipelines in{" "}
                    <span className="font-semibold text-white">Go</span> and{" "}
                    <span className="font-semibold text-white">Python</span>,
                    verified from first principles with{" "}
                    <code className="font-mono text-sm bg-white/10 text-sky-200 px-1.5 py-0.5 rounded">
                      pytest
                    </code>{" "}
                    and{" "}
                    <code className="font-mono text-sm bg-white/10 text-sky-200 px-1.5 py-0.5 rounded">
                      unittest.mock
                    </code>
                    .
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.2,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex flex-wrap items-center gap-3.5 pt-1"
                  >
                    <a
                      href="#work"
                      className="inline-flex items-center px-5 py-2.5 rounded-lg bg-white hover:bg-slate-100 text-slate-900 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      Explore Projects
                    </a>
                    <a
                      href="#translate"
                      className="inline-flex items-center px-5 py-2.5 rounded-lg border border-white/30 bg-white/10 hover:bg-white/15 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 backdrop-blur-xs"
                    >
                      Open Live Translator
                    </a>
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.14,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="lg:col-span-5 flex"
                >
                  <div className="w-full rounded-2xl bg-white/95 backdrop-blur-md text-slate-900 border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.4)] flex flex-col justify-between overflow-hidden">
                    <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between font-mono text-xs text-slate-500">
                      <span className="font-medium text-slate-700">
                        profile.json
                      </span>
                      <span>{PROFILE.location}</span>
                    </div>
                    <pre className="p-6 font-mono text-xs sm:text-[13px] leading-[1.7] overflow-x-auto text-slate-800 flex-1 flex items-center">
                      <code className="block">
                        <span className="text-slate-400">{"{\n"}</span>
                        {"  "}
                        <span className="text-[#0C3559] font-semibold">
                          "name"
                        </span>
                        {": "}
                        <span className="text-sky-700">"Serah John"</span>
                        {",\n  "}
                        <span className="text-[#0C3559] font-semibold">
                          "role"
                        </span>
                        {": "}
                        <span className="text-sky-700">"Backend Developer"</span>
                        {",\n  "}
                        <span className="text-[#0C3559] font-semibold">
                          "focus"
                        </span>
                        {": "}
                        <span className="relative inline-block align-baseline">
                          <span
                            className="invisible select-none"
                            aria-hidden="true"
                          >
                            &quot;tested RESTful APIs&quot;,
                          </span>
                          <AnimatePresence initial={false}>
                            <motion.span
                              key={HERO_MOVING_WORDS[wordIndex]}
                              initial={{ opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -5 }}
                              transition={{
                                duration: 0.85,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="absolute left-0 top-0 whitespace-nowrap"
                            >
                              <span className="text-sky-700">
                                &quot;{HERO_MOVING_WORDS[wordIndex]}&quot;
                              </span>
                              <span className="text-slate-800">,</span>
                            </motion.span>
                          </AnimatePresence>
                        </span>
                        {"\n  "}
                        <span className="text-[#0C3559] font-semibold">
                          "training"
                        </span>
                        {": "}
                        <span className="text-sky-700">
                          "Learn2Earn (2026)"
                        </span>
                        {",\n  "}
                        <span className="text-[#0C3559] font-semibold">
                          "stack"
                        </span>
                        {": ["}
                        <span className="text-sky-700">"Python"</span>
                        {", "}
                        <span className="text-sky-700">"Go"</span>
                        {", "}
                        <span className="text-sky-700">"PostgreSQL"</span>
                        {"],\n  "}
                        <span className="text-[#0C3559] font-semibold">
                          "testing"
                        </span>
                        {": ["}
                        <span className="text-sky-700">"pytest"</span>
                        {", "}
                        <span className="text-sky-700">"unittest.mock"</span>
                        {"]\n"}
                        <span className="text-slate-400">{"}"}</span>
                      </code>
                    </pre>
                    <div className="px-5 py-3.5 bg-slate-50/80 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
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
            </div>
          </div>

          {/* 4-column Architectural Credential Strip (Dark Continuity) */}
          <div className="bg-[#0B1220] border-y border-slate-800/90">
            <div className="max-w-6xl mx-auto px-5 md:px-8">
              <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
                {HERO_CREDENTIALS.map((item) => (
                  <div key={item.label} className="py-5 lg:px-6 first:lg:pl-0">
                    <div className="text-xs text-slate-400">{item.label}</div>
                    <div className="text-sm font-semibold text-white mt-1 tabular-nums">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SELECTED WORK & SKILL FILTER (DARK SCREEN) */}
        <section
          id="work"
          className="no-print bg-[#080E1A] text-slate-100 py-16 md:py-24"
        >
          <div className="max-w-6xl mx-auto px-5 md:px-8 space-y-9">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <p className="text-sm font-medium text-sky-300">
                  Selected Work
                </p>
                <h2 className="text-3xl font-bold tracking-tight text-white text-balance">
                  Engineering projects built from first principles
                </h2>
              </div>
              <p className="text-sm text-slate-400 tabular-nums">
                Showing {visibleProjects.length} of {PROJECTS.length} projects
              </p>
            </div>

            {/* Underline Tab Skill Filter (Zero Pill Clutter) */}
            <div className="space-y-4">
              <div
                role="group"
                aria-label="Filter projects by skill"
                className="flex items-center gap-6 border-b border-slate-800 overflow-x-auto"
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
                          ? "border-sky-400 text-white font-semibold"
                          : "border-transparent text-slate-400 hover:text-slate-200 font-medium"
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
              <p className="text-sm text-slate-300">{activeFilter.description}</p>
            </div>

            {/* Dark Project Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {visibleProjects.map((project) => (
                <article
                  key={project.index}
                  className="bg-[#0F182A] border border-slate-800 hover:border-sky-400/50 hover:bg-[#131F36] rounded-xl p-7 md:p-8 flex flex-col justify-between gap-6 transition-colors duration-150"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3 text-xs text-slate-400">
                      <span className="font-mono font-medium text-sky-300 tabular-nums">
                        {project.index} · {project.stack.join(" · ")}
                      </span>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-slate-300 hover:text-white whitespace-nowrap shrink-0"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-white tracking-tight">
                        {project.title}
                      </h3>
                      <p className="text-sm font-medium text-slate-400 mt-1">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-sm text-slate-200 leading-relaxed">
                      <span className="font-semibold text-white">
                        Role:{" "}
                      </span>
                      {project.role}
                    </p>

                    <ul className="list-disc pl-5 space-y-2 text-sm text-slate-300 leading-relaxed">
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

        {/* ABOUT & LEARNING (DARK SCREEN) */}
        <section
          id="about"
          className="no-print border-t border-slate-800/90 bg-[#0B1220] py-16 md:py-24"
        >
          <div className="max-w-6xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-sky-300">About</p>
                <h2 className="text-3xl font-bold tracking-tight text-white text-balance">
                  Engineering grounded in clarity, testing, and first principles
                </h2>
              </div>

              <div className="flex items-start gap-5 pt-1">
                <div className="w-20 h-20 rounded-full border-2 border-sky-400 bg-[#0C3559] text-sky-200 flex items-center justify-center shrink-0 overflow-hidden">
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

                <div className="space-y-3.5 text-[15px] text-slate-300 leading-relaxed">
                  <p>
                    I am{" "}
                    <span className="font-semibold text-white">
                      {PROFILE.name}
                    </span>
                    , a Backend Developer based in {PROFILE.location}.
                  </p>
                  <p>
                    I completed project-based software engineering training on
                    the Go and Python track at{" "}
                    <span className="font-semibold text-white">
                      Learn2Earn (2026)
                    </span>
                    , where work only counts when it is clean, tested, and
                    verified.
                  </p>
                  <p>
                    I focus on separation of concerns, strict input and error
                    handling, explaining architecture clearly in plain English,
                    and verifying edge cases with{" "}
                    <code className="font-mono text-xs bg-white/10 text-sky-200 px-1.5 py-0.5 rounded">
                      pytest
                    </code>{" "}
                    and{" "}
                    <code className="font-mono text-xs bg-white/10 text-sky-200 px-1.5 py-0.5 rounded">
                      unittest.mock
                    </code>
                    .
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#0F182A] border border-slate-800 rounded-2xl divide-y divide-slate-800">
                {LEARNING_PILLARS.map((item) => (
                  <div key={item.index} className="p-6 flex gap-4">
                    <span className="font-mono text-sm font-semibold text-sky-300 tabular-nums shrink-0 pt-0.5">
                      {item.index}.
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-base font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* LIVE SPEECH-TO-SPEECH TRANSLATION WITH NAVY BLUE WALLPAPER */}
        <section
          id="translate"
          className="no-print relative overflow-hidden bg-[#071A40] border-t border-sky-400/20 py-16 md:py-24"
        >
          <img
            src={CIRCUIT_WALLPAPER_IMAGE}
            alt="Navy blue geometric circuit wallpaper"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-80"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#061534]/70 via-[#081F4D]/50 to-[#061534]/75"
          />

          <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-8 space-y-8">
            <div className="space-y-2 max-w-2xl">
              <p className="text-sm font-medium text-sky-300">
                Live Translation
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-white text-balance">
                Interactive Speech-to-Speech Interpreter
              </h2>
              <p className="text-[15px] text-slate-200 leading-relaxed">
                Designed for global interviews and multilingual engineering
                discussions. Choose a target language, speak into your
                microphone, and hear real-time translated voice output.
              </p>
            </div>

            <LiveTranslator />
          </div>
        </section>

        {/* PRINTABLE RESUME SECTION (DARK DRAFTING DESK) */}
        <section
          id="resume"
          className="border-t border-slate-800 bg-[#080E1A] py-16 md:py-24 print:border-0 print:bg-white print:py-0"
        >
          <div className="max-w-6xl mx-auto px-5 md:px-8 space-y-8 print:max-w-none print:px-0 print:space-y-0">
            <div className="no-print space-y-2 max-w-2xl">
              <p className="text-sm font-medium text-sky-300">Resume</p>
              <h2 className="text-3xl font-bold tracking-tight text-white text-balance">
                Two-Column Resume &amp; PDF Export
              </h2>
            </div>

            <ResumeView
              photoDataUrl={photoDataUrl}
              onPhotoChange={setPhotoDataUrl}
            />
          </div>
        </section>

        {/* CONTACT SECTION (DARK SCREEN) */}
        <section
          id="contact"
          className="no-print border-t border-slate-800 bg-[#0B1220] py-16 md:py-24"
        >
          <div className="max-w-6xl mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-5 space-y-3">
              <p className="text-sm font-medium text-sky-300">Contact</p>
              <h2 className="text-3xl font-bold tracking-tight text-white text-balance">
                Open to Backend Developer roles and collaborations
              </h2>
              <p className="text-[15px] text-slate-300 leading-relaxed">
                Based in {PROFILE.location}. Available for internships, junior
                backend engineering positions, and collaborative builds in Go
                and Python.
              </p>
            </div>

            <div className="md:col-span-7 bg-[#0F182A] border border-slate-800 rounded-2xl divide-y divide-slate-800 overflow-hidden">
              <div className="p-5 sm:px-6 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-xs text-slate-400">Email</div>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm font-medium text-white hover:text-sky-300 break-all"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopyEmail()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 bg-[#152238] hover:bg-[#1B2B47] text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-300" />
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
                className="p-5 sm:px-6 flex items-center justify-between gap-4 hover:bg-[#131F36] transition-colors"
              >
                <div>
                  <div className="text-xs text-slate-400">Phone</div>
                  <div className="text-sm font-medium text-white tabular-nums">
                    {PROFILE.phoneDisplay}
                  </div>
                </div>
                <span className="text-xs font-medium text-sky-300">Call</span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="p-5 sm:px-6 flex items-center justify-between gap-4 hover:bg-[#131F36] transition-colors"
              >
                <div>
                  <div className="text-xs text-slate-400">GitHub</div>
                  <div className="text-sm font-medium text-white">
                    {PROFILE.githubDisplay}
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-sky-300 shrink-0" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="p-5 sm:px-6 flex items-center justify-between gap-4 hover:bg-[#131F36] transition-colors"
              >
                <div className="min-w-0">
                  <div className="text-xs text-slate-400">LinkedIn</div>
                  <div className="text-sm font-medium text-white truncate">
                    {PROFILE.linkedinDisplay}
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-sky-300 shrink-0" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="no-print border-t border-slate-800 bg-[#080E1A] py-8">
        <div className="max-w-6xl mx-auto px-5 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <span>
            © 2026 {PROFILE.name} · {PROFILE.location}
          </span>
          <div className="flex items-center gap-6">
            <a href="#work" className="hover:text-white">
              Work
            </a>
            <a href="#translate" className="hover:text-white">
              Live Translate
            </a>
            <a href="#resume" className="hover:text-white">
              Resume
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
    </MotionConfig>
  );
}
