"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NOW_LINES = [
  "shipping an agentic rag runtime at Boehringer Ingelheim",
  "instrumenting tool-use reliability with deepeval + langfuse",
  "thinking about how evaluation harnesses ship to production",
  "reading: karpathy on the unreasonable effectiveness of rnns",
];

const SERIF = "var(--font-instrument-serif), Georgia, serif";

const NAV_LINKS = [
  { id: "work", label: "work", href: "#work" },
  { id: "about", label: "about", href: "#about" },
  { id: "contact", label: "contact", href: "#contact" },
  { id: "resume", label: "resume", href: "/Neel_Patel_Resume.pdf", external: true },
];

export default function Portfolio() {
  // ── theme + platform detection ───────────────────────────────────────────
  const [theme, setTheme] = useState("light");
  const [mounted, setMounted] = useState(false);
  const [isMac, setIsMac] = useState(true);
  const [isTouch, setIsTouch] = useState(false);
  useEffect(() => {
    setMounted(true);
    const saved = typeof window !== "undefined" ? localStorage.getItem("theme") : null;
    setTheme(saved === "dark" ? "dark" : "light");
    const ua = navigator.userAgent || navigator.platform || "";
    setIsMac(/Mac|iPhone|iPad|iPod/.test(ua));
    setIsTouch(window.matchMedia("(hover: none)").matches);
  }, []);
  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  // ── scroll-spy active section ────────────────────────────────────────────
  const [activeSection, setActiveSection] = useState("home");
  useEffect(() => {
    const sections = ["home", "work", "about", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // ── rotating "now" line ──────────────────────────────────────────────────
  const [nowIdx, setNowIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(
      () => setNowIdx((i) => (i + 1) % NOW_LINES.length),
      4200
    );
    return () => clearInterval(id);
  }, []);

  // ── command palette ──────────────────────────────────────────────────────
  const [cmdkOpen, setCmdkOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCmdkOpen((v) => !v);
      } else if (e.key === "Escape") {
        setCmdkOpen(false);
      } else if ((e.metaKey || e.ctrlKey) && e.key === "j") {
        e.preventDefault();
        toggleTheme();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme]);

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden selection:bg-[var(--accent-soft)] selection:text-[var(--ink)]">
      <BackgroundGrid />

      <PillNav
        activeSection={activeSection}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        theme={theme}
        toggleTheme={toggleTheme}
        mounted={mounted}
        isMac={isMac}
        isTouch={isTouch}
        openCmdk={() => setCmdkOpen(true)}
      />

      <CommandPalette
        open={cmdkOpen}
        setOpen={setCmdkOpen}
        theme={theme}
        toggleTheme={toggleTheme}
        isMac={isMac}
        isTouch={isTouch}
        mounted={mounted}
      />

      <main className="max-w-[1280px] mx-auto">
        {/* Hero */}
        <section
          id="home"
          className="relative min-h-[100dvh] flex flex-col items-center justify-center text-center px-5 sm:px-8 lg:px-12 pt-32 sm:pt-36 pb-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mb-8 sm:mb-12"
          >
            <StatusPill text="~ MLOps Engineer @ Boehringer Ingelheim" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25 }}
            className="leading-[0.96] tracking-[-0.025em] text-[var(--ink)]"
            style={{
              fontFamily: SERIF,
              fontSize: "clamp(2.6rem, 9.5vw, 8rem)",
            }}
          >
            <span className="lowercase">hi, </span>I&apos;m Neel Patel,
            <br />
            <span className="lowercase">an </span>
            <span className="highlight-marker text-[var(--accent)] italic">
              AI/ML
            </span>{" "}
            Engineer.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mt-12 sm:mt-16 w-full max-w-[680px]"
          >
            <LiveAgentRun />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.3 }}
            className="mt-10 font-mono text-[11px] sm:text-[12px] text-[var(--ink-mute)] flex flex-col sm:flex-row sm:items-center sm:justify-center gap-2 sm:gap-3"
          >
            <span className="lowercase tracking-wide">currently</span>
            <span className="hidden sm:inline text-[var(--ink-faint)]">/</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={nowIdx}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.4 }}
                className="text-[var(--ink-soft)]"
              >
                {NOW_LINES[nowIdx]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.6 }}
            onClick={() => setCmdkOpen(true)}
            className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 font-mono text-[10px] sm:text-[11px] text-[var(--ink-mute)] hover:text-[var(--accent)] lowercase tracking-wider flex items-center gap-2 transition-colors"
            aria-label="open quick navigation"
          >
            <SearchIcon />
            <span>quick nav</span>
            {mounted && !isTouch && (
              <kbd className="px-1.5 py-0.5 text-[10px] bg-[var(--bg-elevated)] border border-[var(--line)] rounded-md font-mono">
                {isMac ? "⌘K" : "Ctrl K"}
              </kbd>
            )}
          </motion.button>
        </section>

        {/* Work */}
        <section
          id="work"
          className="px-5 sm:px-8 lg:px-12 py-24 sm:py-32 border-t border-[var(--line)]"
        >
          <div className="flex items-baseline justify-between mb-14 sm:mb-20">
            <h2
              className="lowercase italic text-[var(--ink)]"
              style={{ fontFamily: SERIF, fontSize: "clamp(1.8rem, 4.5vw, 3rem)" }}
            >
              selected work
            </h2>
            <span className="font-mono text-[11px] text-[var(--ink-mute)] lowercase">
              2024 &mdash; 2026
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
            <ProjectCard
              year="2026"
              name="GlassBox"
              tag="agentic ai evaluation platform"
              blurb="Full-stack evaluation harness ingesting 17,000+ agent execution events. MCP-integrated compliance reporting across HIPAA, GDPR, SOC2, AI Act."
              stack={["python", "react 19", "mcp", "openai"]}
              metric="1st · phillycodefest 2026"
              link="https://inhibitor-lab.vercel.app/"
              linkLabel="live ↗"
              Art={ArtGlassBox}
            />
            <ProjectCard
              year="2026"
              name="LLaMA 3 Fine-Tuning Pipeline"
              tag="distributed training + inference optimization"
              blurb="Multi-GPU LoRA/PEFT training with mixed precision and gradient accumulation. FP16 / INT8 quantization experiments measuring perplexity, accuracy, and serving tradeoffs."
              stack={["pytorch", "huggingface", "cuda", "lora"]}
              metric="multi-gpu · slurm"
              link="https://github.com/gh-NeelPatel"
              Art={ArtFineTune}
            />
            <ProjectCard
              year="2025"
              name="Agentic RAG Runtime"
              tag="production system @ Boehringer Ingelheim"
              blurb="Enterprise agentic rag platform on langchain + langgraph with pinecone hybrid retrieval and postgres-backed state. Pydantic-typed tool calls, retry and fallback paths."
              stack={["langgraph", "pinecone", "postgres", "aws"]}
              metric="25% faster deploys"
              link={null}
              Art={ArtRAG}
            />
            <ProjectCard
              year="2025"
              name="ML Retraining Pipeline"
              tag="hybrid cloud + on-prem gpu orchestration"
              blurb="End-to-end retraining pipeline integrating jenkins, aws, openshift, and slurm. Containerized with docker, helm, terraform. MLflow + DeepEval + Langfuse for evaluation and drift monitoring."
              stack={["jenkins", "openshift", "slurm", "terraform"]}
              metric="regulated workloads"
              link={null}
              Art={ArtPipeline}
            />
          </div>
        </section>

        {/* About */}
        <section
          id="about"
          className="px-5 sm:px-8 lg:px-12 py-24 sm:py-32 border-t border-[var(--line)]"
        >
          <div className="grid md:grid-cols-12 gap-10 sm:gap-14">
            <div className="md:col-span-4">
              <h2
                className="lowercase italic mb-6 sm:mb-8 text-[var(--ink)]"
                style={{ fontFamily: SERIF, fontSize: "clamp(1.8rem, 4.5vw, 3rem)" }}
              >
                about
              </h2>
              <div className="font-mono text-[11px] sm:text-[12px] lowercase">
                <div className="text-[var(--accent)]">
                  open for ml / ai full-time roles
                </div>
              </div>
            </div>

            <div className="md:col-span-8 space-y-5 sm:space-y-6 text-[15px] sm:text-[16px] leading-[1.75] text-[var(--ink-soft)] max-w-[60ch]">
              <p>
                I&apos;m finishing an M.S. in Artificial Intelligence at Drexel
                (<span className="text-[var(--ink)] font-medium">3.97/4.0 GPA</span>
                , graduating Spring 2026), and shipping production agentic AI
                for the U.S. arm of Boehringer Ingelheim. Before that, I spent
                my tenure at Matrix Comsec writing C++ and Python for telecom
                systems on Linux. The kind of work that teaches you debuggers
                before frameworks.
              </p>
              <p>
                The throughline is the same in both jobs. I care about the
                boring layer underneath the model: retraining pipelines,
                evaluation harnesses, retrieval paths, the thing that pages you
                at 3am. The interesting question isn&apos;t whether an LLM can
                solve a task; it&apos;s whether the system around it is
                reliable enough that you&apos;d trust it with a regulated
                workflow.
              </p>
              <p>
                Outside work, I read systems papers, lose more chess games
                online than I&apos;d like to admit, and quietly collect
                hackathon wins.
              </p>
            </div>
          </div>

          {/* Animated stats — signature widget */}
          <StatsStrip />
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="px-5 sm:px-8 lg:px-12 py-24 sm:py-32 border-t border-[var(--line)]"
        >
          <div className="flex flex-col gap-12 sm:gap-16">
            <div>
              <h2
                className="lowercase italic mb-4 text-[var(--ink)]"
                style={{ fontFamily: SERIF, fontSize: "clamp(1.8rem, 4.5vw, 3rem)" }}
              >
                say hi.
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[var(--ink-soft)] max-w-[48ch] leading-relaxed">
                Best way to reach me is email. I read everything and try to
                reply within a day.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "email", value: "neelp265@gmail.com", href: "mailto:neelp265@gmail.com" },
                { label: "linkedin", value: "neelpatel265", href: "https://linkedin.com/in/neelpatel265" },
                { label: "github", value: "gh-neelpatel", href: "https://github.com/gh-neelpatel" },
                { label: "phone", value: "(267) 403-9524", href: "tel:2674039524" },
              ].map((c) => {
                const isExternal = c.href.startsWith("http");
                return (
                  <a
                    key={c.label}
                    href={c.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="group bg-[var(--bg-elevated)] border border-[var(--line)] rounded-2xl p-5 sm:p-6 flex flex-col gap-3 transition-all duration-200 hover:border-[var(--accent)] hover:-translate-y-0.5 hover:shadow-[var(--shadow)]"
                  >
                    <span className="font-mono text-[11px] text-[var(--ink-mute)] lowercase">
                      {c.label}
                    </span>
                    <span className="text-[14px] text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors break-all">
                      {c.value}{" "}
                      <span className="text-[var(--ink-faint)] group-hover:text-[var(--accent)]">
                        ↗
                      </span>
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="px-5 sm:px-8 lg:px-12 py-16 sm:py-20 border-t border-[var(--line)]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 sm:gap-14">
            <div className="md:col-span-7 flex flex-col gap-6">
              <p
                className="lowercase italic max-w-[28ch] leading-[1.15] text-[var(--ink)]"
                style={{ fontFamily: SERIF, fontSize: "clamp(1.8rem, 5vw, 3.2rem)" }}
              >
                ship like the model is{" "}
                <span className="highlight-marker text-[var(--accent)]">
                  already
                </span>{" "}
                in production.
              </p>
              <LocationClock />
            </div>

            <div className="md:col-span-5 grid grid-cols-2 gap-8">
              <FooterColumn
                heading="say hi"
                links={[
                  { label: "email", href: "mailto:neelp265@gmail.com" },
                  { label: "linkedin", href: "https://linkedin.com/in/neelpatel265", external: true },
                  { label: "github", href: "https://github.com/gh-neelpatel", external: true },
                  { label: "resume", href: "/Neel_Patel_Resume.pdf", external: true },
                ]}
              />
              <FooterColumn
                heading="page"
                links={[
                  { label: "home", href: "#home" },
                  { label: "work", href: "#work" },
                  { label: "about", href: "#about" },
                  { label: "contact", href: "#contact" },
                ]}
              />
            </div>
          </div>

          <div className="mt-14 sm:mt-20 pt-8 border-t border-[var(--line)] font-mono text-[11px] text-[var(--ink-faint)] lowercase">
            <span>© 2026 Neel Patel</span>
          </div>
        </footer>
      </main>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// Pill nav with brand, section links, theme toggle, ⌘K trigger
// ──────────────────────────────────────────────────────────────────────────
function PillNav({
  activeSection,
  mobileMenuOpen,
  setMobileMenuOpen,
  theme,
  toggleTheme,
  mounted,
  isMac,
  isTouch,
  openCmdk,
}) {
  const isBrandActive = activeSection === "home";

  return (
    <nav className="fixed top-4 sm:top-5 left-0 right-0 z-40 flex justify-center px-4 pointer-events-none">
      <div className="pointer-events-auto w-full max-w-[760px]">
        <div className="bg-[var(--bg-elevated)]/95 backdrop-blur-md rounded-full border border-[var(--line)] shadow-[var(--shadow)] flex items-center justify-between gap-2 px-3 sm:px-5 py-2.5">
          <a
            href="#home"
            className={`font-mono text-[12px] sm:text-[13px] uppercase tracking-[0.08em] px-3 py-1 transition-colors duration-150 ${
              isBrandActive
                ? "text-[var(--accent)]"
                : "text-[var(--ink)] hover:text-[var(--accent)]"
            } nav-underline ${isBrandActive ? "" : "is-inactive"}`}
          >
            neel patel
          </a>

          <div className="hidden sm:flex items-center gap-0">
            <span
              aria-hidden="true"
              className="text-[var(--ink-faint)] mx-1 select-none"
            >
              |
            </span>
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              const trackable = !link.external;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className={`font-mono text-[12px] sm:text-[13px] uppercase tracking-[0.08em] px-3 py-1 transition-colors duration-150 ${
                    isActive
                      ? "text-[var(--accent)]"
                      : "text-[var(--ink-soft)] hover:text-[var(--ink)]"
                  } ${trackable ? `nav-underline ${isActive ? "" : "is-inactive"}` : ""}`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={openCmdk}
              className="hidden sm:flex items-center gap-1.5 font-mono text-[11px] text-[var(--ink-mute)] hover:text-[var(--ink)] px-2 py-1 rounded-md border border-[var(--line)] bg-[var(--bg-sunken)] transition-colors"
              aria-label="open command palette"
            >
              <SearchIcon />
              <span className="lowercase">search</span>
              {mounted && !isTouch && (
                <kbd className="text-[10px]">{isMac ? "⌘K" : "Ctrl K"}</kbd>
              )}
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-[var(--bg-sunken)] transition-colors text-[var(--ink-soft)]"
              aria-label="toggle theme"
              title="toggle theme (⌘J)"
            >
              {mounted ? (
                theme === "dark" ? <SunIcon /> : <MoonIcon />
              ) : (
                <MoonIcon />
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="sm:hidden font-mono text-[12px] text-[var(--ink)] uppercase tracking-wider px-2"
              aria-label={mobileMenuOpen ? "close menu" : "open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? "close" : "menu"}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="sm:hidden mt-2 bg-[var(--bg-elevated)] border border-[var(--line)] rounded-2xl shadow-lg px-5 py-4 flex flex-col gap-3 font-mono text-[13px] uppercase tracking-wider"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-[var(--ink-soft)] hover:text-[var(--accent)] transition-colors py-1"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => {
                  toggleTheme();
                  setMobileMenuOpen(false);
                }}
                className="text-left text-[var(--ink-soft)] hover:text-[var(--accent)] transition-colors py-1 lowercase tracking-wider font-mono text-[13px]"
              >
                {theme === "dark" ? "→ light mode" : "→ dark mode"}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// Command palette — ⌘K opens search; arrows + enter to act
// ──────────────────────────────────────────────────────────────────────────
function CommandPalette({ open, setOpen, theme, toggleTheme, isMac, isTouch, mounted }) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef(null);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const themeHint = !mounted || isTouch ? "" : isMac ? "⌘J" : "Ctrl J";

  const actions = [
    { id: "nav-work", label: "go to work", hint: "section", keywords: "projects portfolio", run: () => scrollTo("work") },
    { id: "nav-about", label: "go to about", hint: "section", keywords: "bio background", run: () => scrollTo("about") },
    { id: "nav-contact", label: "go to contact", hint: "section", keywords: "reach email say hi", run: () => scrollTo("contact") },
    { id: "act-email", label: "email neelp265@gmail.com", hint: "open", keywords: "mail message", run: () => { window.location.href = "mailto:neelp265@gmail.com"; } },
    { id: "act-linkedin", label: "open linkedin", hint: "external ↗", keywords: "social profile", run: () => window.open("https://linkedin.com/in/neelpatel265", "_blank") },
    { id: "act-github", label: "open github", hint: "external ↗", keywords: "code repos repositories", run: () => window.open("https://github.com/gh-neelpatel", "_blank") },
    { id: "act-resume", label: "download resume", hint: "pdf ↗", keywords: "cv pdf", run: () => window.open("/Neel_Patel_Resume.pdf", "_blank") },
    { id: "act-glassbox", label: "open glassbox demo", hint: "external ↗", keywords: "project phillycodefest demo", run: () => window.open("https://inhibitor-lab.vercel.app/", "_blank") },
    { id: "act-theme", label: theme === "dark" ? "switch to light mode" : "switch to dark mode", hint: themeHint, keywords: "theme mode toggle", run: toggleTheme },
  ];

  const filtered = query.trim()
    ? actions.filter((a) => {
        const q = query.toLowerCase();
        return (
          a.label.toLowerCase().includes(q) ||
          a.keywords.toLowerCase().includes(q)
        );
      })
    : actions;

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = filtered[activeIdx];
      if (target) {
        setOpen(false);
        setTimeout(() => target.run(), 50);
      }
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-50 cmdk-backdrop flex items-start justify-center pt-[12vh] px-4"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[560px] bg-[var(--bg-elevated)] border border-[var(--line)] rounded-2xl shadow-[var(--shadow-lg)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label="command palette"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--line)]">
              <span className="font-mono text-[12px] text-[var(--accent)]">
                ⌘
              </span>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="search or jump to…"
                className="flex-1 bg-transparent outline-none text-[14px] text-[var(--ink)] placeholder:text-[var(--ink-faint)] font-sans"
              />
              <kbd className="font-mono text-[10px] text-[var(--ink-faint)] px-1.5 py-0.5 border border-[var(--line)] rounded">
                esc
              </kbd>
            </div>

            <div className="max-h-[60vh] overflow-y-auto py-1">
              {filtered.length === 0 ? (
                <div className="px-4 py-6 text-center font-mono text-[12px] text-[var(--ink-faint)] lowercase">
                  no matches
                </div>
              ) : (
                filtered.map((a, i) => (
                  <button
                    key={a.id}
                    onMouseEnter={() => setActiveIdx(i)}
                    onClick={() => {
                      setOpen(false);
                      setTimeout(() => a.run(), 50);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-2.5 text-left transition-colors ${
                      i === activeIdx
                        ? "bg-[var(--accent-faint)] text-[var(--ink)]"
                        : "text-[var(--ink-soft)] hover:bg-[var(--bg-sunken)]"
                    }`}
                  >
                    <span className="text-[14px] lowercase">{a.label}</span>
                    <span className="font-mono text-[10px] text-[var(--ink-faint)]">
                      {a.hint}
                    </span>
                  </button>
                ))
              )}
            </div>

            <div className="flex items-center justify-between px-4 py-2 border-t border-[var(--line)] font-mono text-[10px] text-[var(--ink-faint)] lowercase">
              <span className="flex items-center gap-3">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
              </span>
              <span>esc close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// Live Agent Run — looping pipeline animation, signature widget
// ──────────────────────────────────────────────────────────────────────────
function LiveAgentRun() {
  const STAGES = [
    { x: 60, label: "query", desc: "intent parsed" },
    { x: 168, label: "embed", desc: "1536-d vector retrieved" },
    { x: 276, label: "retrieve", desc: "12 candidates · pinecone" },
    { x: 384, label: "rerank", desc: "top-4 by ce score" },
    { x: 492, label: "tool", desc: "calling search() · 142ms" },
    { x: 600, label: "respond", desc: "✓ shipped" },
  ];
  const TOTAL_W = 660;
  const STEP_MS = 950;

  const [stage, setStage] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setStage((s) => (s + 1) % STAGES.length), STEP_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="bg-[var(--bg-elevated)] border border-[var(--line)] rounded-2xl px-4 py-5 sm:px-6 sm:py-6 shadow-[var(--shadow)]">
      <div className="flex items-center justify-between mb-3 sm:mb-4 px-1">
        <div className="font-mono text-[10px] sm:text-[11px] text-[var(--ink-mute)] lowercase tracking-wider flex items-center gap-2">
          <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-[var(--accent)]">
            <span className="absolute inset-0 rounded-full bg-[var(--accent)] animate-ping opacity-60" />
          </span>
          <span>agent.run() · live</span>
        </div>
        <div className="font-mono text-[10px] sm:text-[11px] text-[var(--ink-faint)] lowercase">
          eval/v2.4.1
        </div>
      </div>

      <svg
        viewBox={`0 0 ${TOTAL_W} 90`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto"
        aria-hidden="true"
      >
        {/* spine */}
        <line
          x1={STAGES[0].x}
          y1="45"
          x2={STAGES[STAGES.length - 1].x}
          y2="45"
          stroke="var(--line)"
          strokeWidth="1.5"
        />

        {/* progress segment behind token */}
        <motion.line
          x1={STAGES[0].x}
          y1="45"
          y2="45"
          stroke="var(--accent)"
          strokeWidth="2"
          animate={{ x2: STAGES[stage].x }}
          transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
          opacity={0.4}
        />

        {/* nodes */}
        {STAGES.map((s, i) => {
          const reached = i <= stage;
          return (
            <g key={i}>
              <motion.circle
                cx={s.x}
                cy={45}
                animate={{
                  r: i === stage ? 8 : 5,
                  fill: reached ? "var(--accent)" : "var(--ink-faint)",
                  opacity: reached ? 1 : 0.5,
                }}
                transition={{ duration: 0.35 }}
              />
              <text
                x={s.x}
                y={75}
                textAnchor="middle"
                fontFamily="var(--font-jetbrains), monospace"
                fontSize="10"
                fill={i === stage ? "var(--accent)" : "var(--ink-mute)"}
                style={{ transition: "fill 0.25s" }}
              >
                {s.label}
              </text>
            </g>
          );
        })}

        {/* traveling token */}
        <motion.circle
          cy={45}
          r={4}
          fill="var(--accent)"
          animate={{ cx: STAGES[stage].x }}
          transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
          style={{ filter: "drop-shadow(0 0 6px var(--accent))" }}
        />
      </svg>

      <div className="mt-3 flex items-center justify-between px-1 font-mono text-[10px] sm:text-[11px]">
        <AnimatePresence mode="wait">
          <motion.span
            key={stage}
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={{ duration: 0.25 }}
            className="text-[var(--ink-soft)] lowercase tracking-wide"
          >
            <span className="text-[var(--ink-faint)]">›</span>{" "}
            {STAGES[stage].desc}
          </motion.span>
        </AnimatePresence>
        <span className="text-[var(--ink-faint)] lowercase">
          step {stage + 1}/{STAGES.length}
        </span>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// Stats strip — animated counters that count up on scroll
// ──────────────────────────────────────────────────────────────────────────
function StatsStrip() {
  return (
    <div className="mt-16 sm:mt-20 pt-10 border-t border-[var(--line)] grid grid-cols-2 md:grid-cols-4 gap-8">
      <Stat
        to={17832}
        label="agent events evaluated"
        sub="across glassbox + boehringer pipelines"
      />
      <Stat
        to={25}
        suffix="%"
        label="deploy time reduction"
        sub="agentic rag runtime · 2025"
      />
      <Stat
        to={3.97}
        decimals={2}
        label="gpa / 4.00"
        sub="m.s. ai @ drexel · spring 2026"
      />
      <Stat
        to={1}
        prefix=""
        label="first place finish"
        sub="phillycodefest 2026 · $3,000"
      />
    </div>
  );
}

function Stat({ to, suffix = "", prefix = "", decimals = 0, label, sub }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const hasRun = useRef(false);

  useEffect(() => {
    let raf;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRun.current) {
          hasRun.current = true;
          const duration = 1400;
          let start;
          const tick = (t) => {
            if (!start) start = t;
            const progress = Math.min(1, (t - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(eased * to);
            if (progress < 1) raf = requestAnimationFrame(tick);
            else setValue(to);
          };
          raf = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      observer.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [to]);

  const formatted =
    decimals > 0
      ? value.toFixed(decimals)
      : Math.floor(value).toLocaleString();

  return (
    <div ref={ref} className="flex flex-col">
      <div
        className="text-[var(--ink)] tracking-tight tabular-nums"
        style={{
          fontFamily: SERIF,
          fontSize: "clamp(2.4rem, 5.5vw, 3.6rem)",
          lineHeight: 1,
        }}
      >
        {prefix}
        {formatted}
        <span className="text-[var(--accent)]">{suffix}</span>
      </div>
      <div className="mt-3 font-mono text-[11px] text-[var(--ink-mute)] lowercase">
        {label}
      </div>
      <div className="font-mono text-[10px] text-[var(--ink-faint)] lowercase mt-1">
        {sub}
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// Status pill — dot + mono text
// ──────────────────────────────────────────────────────────────────────────
function StatusPill({ text }) {
  return (
    <div className="inline-flex items-center gap-2.5 bg-[var(--bg-elevated)] border border-[var(--line)] rounded-full px-4 py-2 shadow-[var(--shadow)]">
      <span
        aria-hidden="true"
        className="relative inline-flex w-2 h-2 rounded-full bg-[var(--accent)]"
      >
        <span className="absolute inset-0 rounded-full bg-[var(--accent)] animate-ping opacity-60" />
      </span>
      <span className="font-mono text-[11px] sm:text-[12px] text-[var(--ink-soft)] tracking-tight">
        {text}
      </span>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// Background grid
// ──────────────────────────────────────────────────────────────────────────
function BackgroundGrid() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none bg-grid bg-grid-fade"
    />
  );
}

// ──────────────────────────────────────────────────────────────────────────
// Project card — light card with hover lift
// ──────────────────────────────────────────────────────────────────────────
function ProjectCard({ year, name, tag, blurb, stack, metric, link, linkLabel, Art }) {
  const Wrapper = ({ children }) =>
    link ? (
      <a href={link} target="_blank" rel="noopener noreferrer" className="block group">
        {children}
      </a>
    ) : (
      <div className="block group">{children}</div>
    );

  return (
    <Wrapper>
      <article className="flex flex-col gap-5 bg-[var(--bg-elevated)] border border-[var(--line)] rounded-2xl p-4 sm:p-5 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:shadow-[var(--shadow-lg)] group-hover:border-[var(--accent-soft)]">
        <div className="relative aspect-[16/10] bg-[var(--bg-sunken)] border border-[var(--line-soft)] overflow-hidden rounded-xl">
          <Art />
          <div className="absolute inset-0 bg-[var(--accent)]/0 group-hover:bg-[var(--accent)]/[0.04] transition-colors duration-500" />
          <div className="absolute top-3 left-3 font-mono text-[10px] text-[var(--ink-mute)] lowercase flex items-center gap-2 bg-[var(--bg-elevated)]/85 backdrop-blur px-2 py-1 rounded-md">
            <span>{year}</span>
            {link && (
              <span className="text-[var(--accent)]">{linkLabel || "↗"}</span>
            )}
          </div>
          <div className="absolute top-3 right-3 font-mono text-[10px] text-[var(--ink-mute)] lowercase bg-[var(--bg-elevated)]/85 backdrop-blur px-2 py-1 rounded-md max-w-[60%] text-right truncate">
            {metric}
          </div>
        </div>

        <div className="flex flex-col gap-2 px-1">
          <h3
            className="lowercase tracking-tight text-[var(--ink)] transition-colors duration-300 group-hover:text-[var(--accent)]"
            style={{
              fontFamily: SERIF,
              fontSize: "clamp(1.5rem, 2.7vw, 2.1rem)",
              lineHeight: 1.1,
            }}
          >
            {name}
          </h3>
          <div className="font-mono text-[11px] sm:text-[12px] text-[var(--ink-mute)] lowercase">
            {tag}
          </div>
          <p className="text-[14px] leading-relaxed text-[var(--ink-soft)] max-w-[54ch] mt-1">
            {blurb}
          </p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {stack.map((s) => (
              <span
                key={s}
                className="font-mono text-[10px] text-[var(--ink-mute)] lowercase px-2 py-1 bg-[var(--bg-sunken)] border border-[var(--line-soft)] rounded-md"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </article>
    </Wrapper>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// Theme icons
// ──────────────────────────────────────────────────────────────────────────
function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}
function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}
function SearchIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// Footer: live clock + column nav
// ──────────────────────────────────────────────────────────────────────────
function LocationClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => {
      const formatted = new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
        timeZone: "America/New_York",
        timeZoneName: "short",
        hour12: true,
      }).format(new Date());
      setTime(formatted.toUpperCase());
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="font-mono text-[11px] sm:text-[12px] text-[var(--ink-mute)] tracking-wider uppercase tabular-nums">
      <span>greater philadelphia area, pa</span>
      <span className="mx-2 text-[var(--ink-faint)]" aria-hidden="true">
        *
      </span>
      <span suppressHydrationWarning>{time || "—:—:—"}</span>
    </div>
  );
}

function FooterColumn({ heading, links }) {
  return (
    <div className="flex flex-col gap-3">
      <h4 className="font-mono text-[10px] sm:text-[11px] text-[var(--ink-faint)] uppercase tracking-[0.14em] mb-1">
        {heading}
      </h4>
      <ul className="flex flex-col gap-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target={l.external ? "_blank" : undefined}
              rel={l.external ? "noopener noreferrer" : undefined}
              className="font-mono text-[12px] sm:text-[13px] uppercase tracking-[0.08em] text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// SVG project art (theme-aware via currentColor + CSS vars)
// ──────────────────────────────────────────────────────────────────────────
function ArtGlassBox() {
  const rows = 8;
  const cols = 18;
  const round = (n) => Math.round(n * 1000) / 1000;
  const dots = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const intensity = round(Math.sin((r + c) * 0.4) * 0.5 + 0.5);
      const isAccent = (r + c * 2) % 11 === 0;
      const opacity = isAccent ? 0.95 : round(0.35 + intensity * 0.45);
      dots.push({ r, c, opacity, isAccent });
    }
  }
  return (
    <svg viewBox="0 0 360 220" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
      {dots.map((d, i) => (
        <circle
          key={i}
          cx={30 + d.c * 17}
          cy={30 + d.r * 22}
          r={d.isAccent ? 2.5 : 1.5}
          fill={d.isAccent ? "var(--accent)" : "var(--ink-faint)"}
          opacity={d.opacity}
        />
      ))}
      <text x="20" y="200" fill="var(--ink-faint)" fontFamily="var(--font-jetbrains), monospace" fontSize="9">
        17,000 events / 36 behaviors
      </text>
    </svg>
  );
}

function ArtFineTune() {
  return (
    <svg viewBox="0 0 360 220" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={`h${i}`} x1="20" y1={40 + i * 35} x2="340" y2={40 + i * 35} stroke="var(--line)" strokeWidth="1" />
      ))}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <line key={`v${i}`} x1={30 + i * 50} y1="35" x2={30 + i * 50} y2="185" stroke="var(--line)" strokeWidth="1" />
      ))}
      <path d="M 20 60 Q 80 80, 120 100 T 220 130 T 340 150" stroke="var(--ink-faint)" strokeWidth="1.5" fill="none" />
      <path d="M 20 80 Q 80 110, 120 130 T 220 160 T 340 175" stroke="var(--accent)" strokeWidth="2.2" fill="none" />
      <text x="20" y="25" fill="var(--ink-mute)" fontFamily="var(--font-jetbrains), monospace" fontSize="9">loss</text>
      <text x="310" y="25" fill="var(--accent)" fontFamily="var(--font-jetbrains), monospace" fontSize="9">lora / peft</text>
      <text x="20" y="205" fill="var(--ink-faint)" fontFamily="var(--font-jetbrains), monospace" fontSize="9">steps</text>
    </svg>
  );
}

function ArtRAG() {
  const nodes = [
    { x: 60, y: 110, r: 6, label: "query" },
    { x: 130, y: 70, r: 5, label: "embed" },
    { x: 130, y: 150, r: 5, label: "rerank" },
    { x: 210, y: 60, r: 4, label: "" },
    { x: 210, y: 100, r: 4, label: "" },
    { x: 210, y: 140, r: 4, label: "" },
    { x: 210, y: 180, r: 4, label: "" },
    { x: 290, y: 110, r: 7, accent: true, label: "agent" },
  ];
  const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [3, 7], [4, 7], [5, 7], [6, 7]];
  return (
    <svg viewBox="0 0 360 220" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
      {edges.map(([a, b], i) => (
        <line key={i} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} stroke="var(--line)" strokeWidth="1" />
      ))}
      {nodes.map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r={n.r} fill={n.accent ? "var(--accent)" : "var(--ink-faint)"} opacity={n.accent ? 1 : 0.75} />
          {n.label && (
            <text x={n.x} y={n.y + n.r + 14} textAnchor="middle" fill={n.accent ? "var(--accent)" : "var(--ink-mute)"} fontFamily="var(--font-jetbrains), monospace" fontSize="9">
              {n.label}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

function ArtPipeline() {
  const stages = [
    { x: 30, label: "ingest" },
    { x: 95, label: "feature" },
    { x: 160, label: "train" },
    { x: 225, label: "eval" },
    { x: 290, label: "deploy" },
  ];
  return (
    <svg viewBox="0 0 360 220" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
      <line x1="30" y1="110" x2="330" y2="110" stroke="var(--line)" strokeWidth="1" />
      {stages.map((s, i) => {
        const isAccent = i === 3;
        return (
          <g key={i}>
            <rect
              x={s.x - 18}
              y="95"
              width="36"
              height="30"
              fill={isAccent ? "var(--accent)" : "var(--bg-elevated)"}
              stroke={isAccent ? "var(--accent)" : "var(--ink-faint)"}
              strokeWidth="1"
              rx="4"
            />
            <text x={s.x} y="148" textAnchor="middle" fill={isAccent ? "var(--accent)" : "var(--ink-mute)"} fontFamily="var(--font-jetbrains), monospace" fontSize="9">
              {s.label}
            </text>
            {i < stages.length - 1 && (
              <text x={s.x + 32} y="114" fill="var(--ink-faint)" fontFamily="var(--font-jetbrains), monospace" fontSize="10">→</text>
            )}
          </g>
        );
      })}
      <text x="30" y="60" fill="var(--ink-mute)" fontFamily="var(--font-jetbrains), monospace" fontSize="9">retraining pipeline</text>
      <text x="30" y="195" fill="var(--ink-faint)" fontFamily="var(--font-jetbrains), monospace" fontSize="8">jenkins · openshift · slurm · aws</text>
    </svg>
  );
}
