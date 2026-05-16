import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

// ──────────────────────────────────────────────────────────────────────────
// Neel Patel — ai systems engineer
// v2: fully responsive (360px → 2560px), touch-aware, with project artwork.
// One file. Drop into Next.js as app/page.jsx, install framer-motion.
// ──────────────────────────────────────────────────────────────────────────

export default function Portfolio() {
  // ── detect pointer type so we don't break touch ─────────────────────────
  const [hasFinePointer, setHasFinePointer] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setHasFinePointer(mq.matches);
    const onChange = (e) => setHasFinePointer(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  // ── custom cursor (desktop only) ────────────────────────────────────────
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 500, damping: 40, mass: 0.4 });
  const springY = useSpring(cursorY, { stiffness: 500, damping: 40, mass: 0.4 });
  const [cursorVariant, setCursorVariant] = useState("default");

  useEffect(() => {
    if (!hasFinePointer) return;
    const move = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [hasFinePointer, cursorX, cursorY]);

  const hoverLink = () => hasFinePointer && setCursorVariant("link");
  const leaveLink = () => hasFinePointer && setCursorVariant("default");

  // ── mobile menu ─────────────────────────────────────────────────────────
  const [menuOpen, setMenuOpen] = useState(false);

  // ── rotating "now" line ─────────────────────────────────────────────────
  const nowLines = [
    "shipping an agentic rag runtime at Boehringer Ingelheim",
    "instrumenting tool-use reliability with deepeval + langfuse",
    "thinking about how evaluation harnesses ship to production",
    "reading: karpathy on the unreasonable effectiveness of rnns",
  ];
  const [nowIdx, setNowIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setNowIdx((i) => (i + 1) % nowLines.length), 4200);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      style={{ cursor: hasFinePointer ? "none" : "auto" }}
      className="min-h-[100dvh] w-full bg-[#0a0a0a] text-[#e8e6e1] selection:bg-[#c9a96e] selection:text-[#0a0a0a] overflow-x-hidden"
    >
      <FontImports />
      {hasFinePointer && <Cursor x={springX} y={springY} variant={cursorVariant} />}
      <Grain />

      {/* ── nav ─────────────────────────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md bg-[#0a0a0a]/70 border-b border-[#141414]">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between px-5 sm:px-8 lg:px-14 py-4 sm:py-5 text-[13px]">
          <a
            href="#top"
            onMouseEnter={hoverLink}
            onMouseLeave={leaveLink}
            className="font-mono lowercase tracking-tighter text-[#e8e6e1] hover:text-[#c9a96e] transition-colors"
          >
            Neel Patel
          </a>

          {/* desktop links */}
          <div className="hidden md:flex items-center gap-8 font-mono lowercase text-[#8a8881] text-[13px]">
            <a href="#work" onMouseEnter={hoverLink} onMouseLeave={leaveLink} className="hover:text-[#e8e6e1] transition-colors">work</a>
            <a href="#about" onMouseEnter={hoverLink} onMouseLeave={leaveLink} className="hover:text-[#e8e6e1] transition-colors">about</a>
            <a href="#contact" onMouseEnter={hoverLink} onMouseLeave={leaveLink} className="hover:text-[#e8e6e1] transition-colors">contact</a>
            <a href="/Neel_Patel_Resume.pdf" onMouseEnter={hoverLink} onMouseLeave={leaveLink} className="hover:text-[#e8e6e1] transition-colors">resume</a>
          </div>

          {/* mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden font-mono text-[#8a8881] hover:text-[#e8e6e1] transition-colors text-[13px] lowercase"
            aria-label="menu"
          >
            {menuOpen ? "close" : "menu"}
          </button>
        </div>

        {/* mobile menu drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden border-t border-[#141414] overflow-hidden"
            >
              <div className="px-5 py-6 flex flex-col gap-4 font-mono lowercase text-[15px]">
                {[
                  { href: "#work", label: "work" },
                  { href: "#about", label: "about" },
                  { href: "#contact", label: "contact" },
                  { href: "/Neel_Patel_Resume.pdf", label: "resume ↗" },
                ].map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-[#a8a59e] hover:text-[#c9a96e] transition-colors"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="max-w-[1440px] mx-auto">
        {/* ── hero ──────────────────────────────────────────────────────── */}
        <section
          id="top"
          className="relative min-h-[100dvh] flex flex-col justify-center px-5 sm:px-8 lg:px-14 pt-28 sm:pt-32 pb-16 sm:pb-24"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-mono text-[11px] sm:text-[12px] text-[#8a8881] mb-8 sm:mb-12 flex items-center gap-3"
          >
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#c9a96e] animate-pulse" />
            <span className="lowercase">~ MLOps engineer @ Boehringer Ingelheim</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="lowercase leading-[0.95] tracking-[-0.02em]"
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: "clamp(2.2rem, 9vw, 8rem)",
            }}
          >
            hi, i'm Neel,
            <br />
            an <em className="text-[#c9a96e] italic">ai systems</em> engineer.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9 }}
            className="mt-8 sm:mt-10 max-w-[44ch] text-[14px] sm:text-[15px] leading-relaxed text-[#a8a59e]"
          >
            I build the infrastructure underneath agentic ai, retraining
            pipelines, evaluation harnesses, retrieval runtimes, the kind of
            work that turns a clever demo into a system you can put a regulated
            business on.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.4 }}
            className="mt-10 sm:mt-16 font-mono text-[11px] sm:text-[12px] text-[#6b6962] flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3"
          >
            <span className="lowercase flex items-center gap-3">
              <span>currently</span>
              <span className="hidden sm:inline text-[#8a8881]">/</span>
            </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={nowIdx}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.5 }}
                className="text-[#a8a59e]"
              >
                {nowLines[nowIdx]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2 }}
            className="absolute bottom-6 sm:bottom-10 left-5 sm:left-8 lg:left-14 font-mono text-[10px] sm:text-[11px] text-[#6b6962] lowercase flex items-center gap-3"
          >
            <span>scroll</span>
            <span className="w-6 sm:w-8 h-px bg-[#6b6962]" />
          </motion.div>
        </section>

        {/* ── selected work ─────────────────────────────────────────────── */}
        <section id="work" className="px-5 sm:px-8 lg:px-14 py-20 sm:py-32 border-t border-[#1a1a1a]">
          <div className="flex items-baseline justify-between mb-12 sm:mb-20">
            <h2
              className="lowercase italic"
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontSize: "clamp(1.6rem, 4vw, 2.6rem)",
              }}
            >
              selected work
            </h2>
            <span className="font-mono text-[10px] sm:text-[11px] text-[#6b6962] lowercase">
              2024 — 2026
            </span>
          </div>

          {/* project grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
            <ProjectCard
              year="2026"
              name="GlassBox"
              tag="agentic ai evaluation platform"
              blurb="Full-stack evaluation harness ingesting 17,000+ agent execution events. MCP-integrated compliance reporting across HIPAA, GDPR, SOC2, AI Act."
              stack={["python", "react 19", "mcp", "openai"]}
              metric="1st place · phillycodefest 2026 · $3k"
              link="https://inhibitor-lab.vercel.app/"
              linkLabel="live ↗"
              hover={hoverLink}
              leave={leaveLink}
              Art={ArtGlassBox}
              featured
            />
            <ProjectCard
              year="2026"
              name="LLaMA 3 Fine-Tuning Pipeline"
              tag="distributed training + inference optimization"
              blurb="Multi-GPU LoRA/PEFT training with mixed precision and gradient accumulation. FP16 / INT8 quantization experiments measuring perplexity, accuracy, and serving tradeoffs."
              stack={["pytorch", "huggingface", "cuda", "lora"]}
              metric="multi-gpu · slurm orchestration"
              link="https://github.com/gh-NeelPatel"
              hover={hoverLink}
              leave={leaveLink}
              Art={ArtFineTune}
            />
            <ProjectCard
              year="2025"
              name="Agentic RAG Runtime"
              tag="production system @ Boehringer Ingelheim"
              blurb="Enterprise agentic rag platform on langchain + langgraph with pinecone hybrid retrieval and postgres-backed state. Pydantic-typed tool calls, retry and fallback paths."
              stack={["langgraph", "pinecone", "postgres", "aws"]}
              metric="25% deploy time reduction · production"
              link={null}
              hover={hoverLink}
              leave={leaveLink}
              Art={ArtRAG}
            />
            <ProjectCard
              year="2025"
              name="ML Retraining Pipeline"
              tag="hybrid cloud + on-prem gpu orchestration"
              blurb="End-to-end retraining pipeline integrating jenkins, aws, openshift, and slurm. Containerized with docker, helm, terraform. MLflow + DeepEval + Langfuse for evaluation and drift monitoring."
              stack={["jenkins", "openshift", "slurm", "terraform"]}
              metric="enterprise · regulated workloads"
              link={null}
              hover={hoverLink}
              leave={leaveLink}
              Art={ArtPipeline}
            />
          </div>
        </section>

        {/* ── about ─────────────────────────────────────────────────────── */}
        <section id="about" className="px-5 sm:px-8 lg:px-14 py-20 sm:py-32 border-t border-[#1a1a1a]">
          <div className="grid md:grid-cols-12 gap-8 sm:gap-12">
            <div className="md:col-span-4">
              <h2
                className="lowercase italic mb-6 sm:mb-8"
                style={{
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  fontSize: "clamp(1.6rem, 4vw, 2.6rem)",
                }}
              >
                about
              </h2>
              <div className="font-mono text-[11px] sm:text-[12px] text-[#6b6962] lowercase space-y-2">
                <div>philadelphia, pa</div>
                <div>open to relocate</div>
                <div className="pt-3 text-[#c9a96e]">open to ml / ai systems roles</div>
              </div>
            </div>

            <div className="md:col-span-8 space-y-5 sm:space-y-6 text-[14px] sm:text-[15px] leading-[1.75] text-[#a8a59e] max-w-[58ch]">
              <p>
                I'm finishing an M.S. in Artificial Intelligence at Drexel
                (<span className="text-[#e8e6e1]">3.97/4.0 GPA</span>, graduating Spring 2026),
                and shipping production agentic ai for the U.S. arm of Boehringer
                Ingelheim. Before that I spent a year at Matrix Comsec writing
                C++ and Python for telecom systems on Linux, the kind of work
                that teaches you debuggers before frameworks.
              </p>
              <p>
                The throughline is the same in both. I care about the boring
                layer underneath the model, the retraining pipeline, the
                evaluation harness, the retrieval path, the thing that pages
                you at 3am. The interesting question isn't whether an llm can
                solve a task; it's whether the system around it is reliable
                enough that you'd trust it with a regulated workflow.
              </p>
              <p>
                When I'm not at a terminal I'm reading systems papers, losing
                at chess online, and quietly collecting hackathon wins (most
                recently $3k at PhillyCodefest 2026 over 50+ teams).
              </p>
            </div>
          </div>

          <div className="mt-14 sm:mt-20 pt-8 border-t border-[#1a1a1a] grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 font-mono text-[10px] sm:text-[11px] text-[#6b6962] lowercase">
            {[
              { label: "education", a: "Drexel University", b: "m.s. ai/ml · 3.97 gpa" },
              { label: "currently", a: "Boehringer Ingelheim", b: "MLOps engineer" },
              { label: "previously", a: "Matrix Comsec", b: "software engineer · 1y" },
              { label: "latest win", a: "PhillyCodefest 2026", b: "1st place · $3,000" },
            ].map((card) => (
              <div key={card.label}>
                <div className="text-[#8a8881] mb-1">{card.label}</div>
                <div className="text-[#e8e6e1]">{card.a}</div>
                <div>{card.b}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── contact ───────────────────────────────────────────────────── */}
        <section id="contact" className="px-5 sm:px-8 lg:px-14 py-20 sm:py-32 border-t border-[#1a1a1a]">
          <div className="flex flex-col gap-10 sm:gap-16">
            <div>
              <h2
                className="lowercase italic mb-4"
                style={{
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  fontSize: "clamp(1.6rem, 4vw, 2.6rem)",
                }}
              >
                say hi.
              </h2>
              <p className="text-[14px] sm:text-[15px] text-[#a8a59e] max-w-[44ch] leading-relaxed">
                Best way to reach me is email. I read everything and try to
                reply within a day.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#1a1a1a] border border-[#1a1a1a]">
              {[
                { label: "email", value: "neelp265@gmail.com", href: "mailto:neelp265@gmail.com" },
                { label: "linkedin", value: "neelpatel265", href: "https://linkedin.com/in/neelpatel265" },
                { label: "github", value: "gh-neelpatel", href: "https://github.com/gh-neelpatel" },
                { label: "phone", value: "(267) 403-9524", href: "tel:2674039524" },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  onMouseEnter={hoverLink}
                  onMouseLeave={leaveLink}
                  className="bg-[#0a0a0a] hover:bg-[#0d0d0d] transition-colors p-5 sm:p-6 flex flex-col gap-3 group"
                >
                  <span className="font-mono text-[10px] sm:text-[11px] text-[#6b6962] lowercase">
                    {c.label}
                  </span>
                  <span className="text-[13px] sm:text-[14px] text-[#e8e6e1] group-hover:text-[#c9a96e] transition-colors break-all">
                    {c.value} <span className="opacity-50">↗</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ── footer ────────────────────────────────────────────────────── */}
        <footer className="px-5 sm:px-8 lg:px-14 py-12 sm:py-16 border-t border-[#1a1a1a]">
          <div className="flex flex-col gap-10">
            <p
              className="lowercase italic max-w-[24ch] leading-[1.15]"
              style={{
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontSize: "clamp(1.6rem, 4.5vw, 3rem)",
              }}
            >
              the best systems
              <br />
              <span className="text-[#c9a96e]">disappear</span> behind
              <br />
              the work they do.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-8 border-t border-[#1a1a1a] font-mono text-[10px] text-[#4a4842] lowercase">
              <span>© 2026 Neel Patel</span>
              <span>built in philadelphia · last updated may 2026</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// project card — with SVG artwork
// ──────────────────────────────────────────────────────────────────────────
function ProjectCard({ year, name, tag, blurb, stack, metric, link, linkLabel, hover, leave, Art, featured }) {
  const Wrapper = ({ children }) =>
    link ? (
      <a
        href={link}
        target="_blank"
        rel="noreferrer"
        onMouseEnter={hover}
        onMouseLeave={leave}
        className="block group"
      >
        {children}
      </a>
    ) : (
      <div onMouseEnter={hover} onMouseLeave={leave} className="block group">
        {children}
      </div>
    );

  return (
    <Wrapper>
      <article className={`flex flex-col gap-4 sm:gap-5 ${featured ? "md:col-span-1" : ""}`}>
        {/* artwork */}
        <div className="relative aspect-[16/10] bg-[#0d0d0d] border border-[#1a1a1a] overflow-hidden rounded-sm">
          <Art />
          {/* hover overlay */}
          <div className="absolute inset-0 bg-[#c9a96e]/0 group-hover:bg-[#c9a96e]/[0.04] transition-colors duration-500" />
          {/* corner marker */}
          <div className="absolute top-3 left-3 font-mono text-[10px] text-[#6b6962] lowercase flex items-center gap-2">
            <span>{year}</span>
            {link && (
              <span className="text-[#c9a96e] opacity-80 group-hover:opacity-100 transition-opacity">
                {linkLabel || "↗"}
              </span>
            )}
          </div>
          <div className="absolute top-3 right-3 font-mono text-[10px] text-[#6b6962] lowercase">
            {metric}
          </div>
        </div>

        {/* meta */}
        <div className="flex flex-col gap-2">
          <h3
            className="lowercase tracking-tight transition-colors duration-300 group-hover:text-[#c9a96e]"
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: "clamp(1.4rem, 2.5vw, 2rem)",
              lineHeight: 1.1,
            }}
          >
            {name}
          </h3>
          <div className="font-mono text-[11px] sm:text-[12px] text-[#8a8881] lowercase">
            {tag}
          </div>
          <p className="text-[13px] sm:text-[14px] leading-relaxed text-[#a8a59e] max-w-[52ch] mt-1">
            {blurb}
          </p>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {stack.map((s) => (
              <span
                key={s}
                className="font-mono text-[10px] text-[#6b6962] lowercase px-2 py-1 border border-[#1a1a1a] rounded-sm"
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
// SVG artwork — one per project, abstract, on-brand
// ──────────────────────────────────────────────────────────────────────────

// GlassBox: a layered "audit grid" of event dots forming a soft gradient
function ArtGlassBox() {
  const rows = 8;
  const cols = 18;
  const dots = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const intensity = Math.sin((r + c) * 0.4) * 0.5 + 0.5;
      const isAccent = (r + c * 2) % 11 === 0;
      dots.push({ r, c, intensity, isAccent });
    }
  }
  return (
    <svg
      viewBox="0 0 360 220"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full"
    >
      <rect width="360" height="220" fill="#0d0d0d" />
      {dots.map((d, i) => (
        <circle
          key={i}
          cx={30 + d.c * 17}
          cy={30 + d.r * 22}
          r={d.isAccent ? 2.5 : 1.5}
          fill={d.isAccent ? "#c9a96e" : "#3a3a36"}
          opacity={d.isAccent ? 0.9 : 0.25 + d.intensity * 0.5}
        />
      ))}
      {/* corner label */}
      <text
        x="20"
        y="200"
        fill="#3a3a36"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9"
      >
        17,000 events / 36 behaviors
      </text>
    </svg>
  );
}

// Fine-tuning: stylized loss curves
function ArtFineTune() {
  return (
    <svg viewBox="0 0 360 220" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <rect width="360" height="220" fill="#0d0d0d" />
      {/* grid */}
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={`h${i}`} x1="20" y1={40 + i * 35} x2="340" y2={40 + i * 35} stroke="#1a1a1a" strokeWidth="1" />
      ))}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <line key={`v${i}`} x1={30 + i * 50} y1="35" x2={30 + i * 50} y2="185" stroke="#1a1a1a" strokeWidth="1" />
      ))}
      {/* baseline curve */}
      <path
        d="M 20 60 Q 80 80, 120 100 T 220 130 T 340 150"
        stroke="#3a3a36"
        strokeWidth="1.5"
        fill="none"
      />
      {/* LoRA curve */}
      <path
        d="M 20 80 Q 80 110, 120 130 T 220 160 T 340 175"
        stroke="#c9a96e"
        strokeWidth="2"
        fill="none"
      />
      {/* labels */}
      <text x="20" y="25" fill="#6b6962" fontFamily="JetBrains Mono, monospace" fontSize="9">
        loss
      </text>
      <text x="320" y="25" fill="#c9a96e" fontFamily="JetBrains Mono, monospace" fontSize="9">
        lora / peft
      </text>
      <text x="20" y="205" fill="#3a3a36" fontFamily="JetBrains Mono, monospace" fontSize="9">
        steps
      </text>
    </svg>
  );
}

// RAG: a graph of nodes with edges representing retrieval flow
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
  const edges = [
    [0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [3, 7], [4, 7], [5, 7], [6, 7],
  ];
  return (
    <svg viewBox="0 0 360 220" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <rect width="360" height="220" fill="#0d0d0d" />
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke="#2a2a26"
          strokeWidth="1"
        />
      ))}
      {nodes.map((n, i) => (
        <g key={i}>
          <circle
            cx={n.x}
            cy={n.y}
            r={n.r}
            fill={n.accent ? "#c9a96e" : "#3a3a36"}
            opacity={n.accent ? 1 : 0.7}
          />
          {n.label && (
            <text
              x={n.x}
              y={n.y + n.r + 14}
              textAnchor="middle"
              fill={n.accent ? "#c9a96e" : "#6b6962"}
              fontFamily="JetBrains Mono, monospace"
              fontSize="9"
            >
              {n.label}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

// Pipeline: a flow of stages with a single highlighted handoff
function ArtPipeline() {
  const stages = [
    { x: 30, label: "ingest" },
    { x: 95, label: "feature" },
    { x: 160, label: "train" },
    { x: 225, label: "eval" },
    { x: 290, label: "deploy" },
  ];
  return (
    <svg viewBox="0 0 360 220" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <rect width="360" height="220" fill="#0d0d0d" />
      {/* horizontal track */}
      <line x1="30" y1="110" x2="330" y2="110" stroke="#1a1a1a" strokeWidth="1" />
      {stages.map((s, i) => {
        const isAccent = i === 3; // highlight eval
        return (
          <g key={i}>
            <rect
              x={s.x - 18}
              y="95"
              width="36"
              height="30"
              fill={isAccent ? "#c9a96e" : "#0d0d0d"}
              stroke={isAccent ? "#c9a96e" : "#3a3a36"}
              strokeWidth="1"
            />
            <text
              x={s.x}
              y="148"
              textAnchor="middle"
              fill={isAccent ? "#c9a96e" : "#6b6962"}
              fontFamily="JetBrains Mono, monospace"
              fontSize="9"
            >
              {s.label}
            </text>
            {i < stages.length - 1 && (
              <text
                x={s.x + 32}
                y="114"
                fill="#3a3a36"
                fontFamily="JetBrains Mono, monospace"
                fontSize="10"
              >
                →
              </text>
            )}
          </g>
        );
      })}
      <text
        x="30"
        y="60"
        fill="#6b6962"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9"
      >
        retraining pipeline
      </text>
      <text
        x="30"
        y="195"
        fill="#3a3a36"
        fontFamily="JetBrains Mono, monospace"
        fontSize="8"
      >
        jenkins · openshift · slurm · aws
      </text>
    </svg>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// custom cursor — desktop only
// ──────────────────────────────────────────────────────────────────────────
function Cursor({ x, y, variant }) {
  const isLink = variant === "link";
  return (
    <>
      <motion.div
        style={{ translateX: x, translateY: y, x: "-50%", y: "-50%" }}
        animate={{
          width: isLink ? 56 : 28,
          height: isLink ? 56 : 28,
          borderColor: isLink ? "#c9a96e" : "#e8e6e1",
          opacity: isLink ? 1 : 0.5,
        }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed top-0 left-0 z-50 rounded-full border mix-blend-difference"
      />
      <motion.div
        style={{ translateX: x, translateY: y, x: "-50%", y: "-50%" }}
        animate={{ width: isLink ? 0 : 4, height: isLink ? 0 : 4 }}
        transition={{ duration: 0.2 }}
        className="pointer-events-none fixed top-0 left-0 z-50 rounded-full bg-[#e8e6e1] mix-blend-difference"
      />
    </>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// grain overlay
// ──────────────────────────────────────────────────────────────────────────
function Grain() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 opacity-[0.05] mix-blend-overlay"
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
      }}
    />
  );
}

// ──────────────────────────────────────────────────────────────────────────
// fonts
// ──────────────────────────────────────────────────────────────────────────
function FontImports() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@300;400;500&family=Inter+Tight:wght@300;400;500&display=swap');
      html { font-size: 16px; -webkit-text-size-adjust: 100%; }
      body { font-family: 'Inter Tight', system-ui, sans-serif; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
      .font-mono { font-family: 'JetBrains Mono', ui-monospace, monospace; }
      /* better tap targets on mobile */
      @media (hover: none) {
        a, button { min-height: 44px; }
      }
      /* prevent horizontal scroll on small screens */
      body { overflow-x: hidden; }
    `}</style>
  );
}
