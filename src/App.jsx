import { useState, useEffect, useRef } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const PERSON = {
  name: "Hoang Thien Bach",
  firstName: "Bach",
  role: "Full-Stack Developer",
  email: "bachhoang20041110@gmail.com",
  phone: "0374 947 117",
  github: "github.com/thyenbvck",
  githubUrl: "https://github.com/thyenbvck",
  linkedIn: "https://www.linkedin.com/in/b%C3%A1ch-ho%C3%A0ng-369a7627a/",
  location: "Ho Chi Minh City, Vietnam",
  bio: "I build scalable web applications, modern interfaces and AI-powered products. I enjoy working across the entire stack — from system architecture and APIs to frontend interactions and deployment.",
  available: true,
};

const STATS = [
  { value: "1+", label: "Year Experience" },
  { value: "10+", label: "Projects Built" },
  { value: "15+", label: "Technologies" },
  { value: "\u221E", label: "Things to Learn" },
];

const TECH_STACK = {
  Frontend: [
    { name: "React.js", desc: "UI library", count: "Used in 8+ projects" },
    { name: "Next.js", desc: "React framework", count: "Used in 5+ projects" },
    { name: "TypeScript", desc: "Typed JavaScript", count: "Used in all projects" },
    { name: "Tailwind CSS", desc: "Utility-first CSS", count: "Used in 8+ projects" },
    { name: "Redux / RTK", desc: "State management", count: "Used in 4+ projects" },
    { name: "Zustand", desc: "Lightweight state", count: "Used in 3+ projects" },
  ],
  Backend: [
    { name: "Node.js", desc: "JS runtime", count: "Used in 6+ projects" },
    { name: "NestJS", desc: "Node framework", count: "Used in 4+ projects" },
    { name: "Spring Boot", desc: "Java framework", count: "Used in 2+ projects" },
    { name: "PostgreSQL", desc: "Relational DB", count: "Used in 5+ projects" },
    { name: "MongoDB", desc: "Document DB", count: "Used in 2+ projects" },
    { name: "Redis", desc: "In-memory store", count: "Used in 3+ projects" },
  ],
  DevOps: [
    { name: "Docker", desc: "Containerization", count: "Used in 5+ projects" },
    { name: "GitHub Actions", desc: "CI/CD pipeline", count: "Used in 4+ projects" },
    { name: "Oracle Cloud", desc: "Cloud platform", count: "Used in 2+ projects" },
    { name: "Socket.IO", desc: "Real-time comms", count: "Used in 3+ projects" },
    { name: "Prisma ORM", desc: "Type-safe ORM", count: "Used in 4+ projects" },
    { name: "JWT & OAuth2", desc: "Auth standards", count: "Used in all projects" },
  ],
};

const PROJECTS = [
  {
    num: "01",
    name: "Candy",
    tagline: "Full-stack K-Beauty E-commerce Platform",
    desc: "End-to-end e-commerce system with product catalog, cart, checkout, order tracking, reviews, live chat, and admin panel. Features JWT + OAuth2 auth, PayOS QR payments, and BullMQ background jobs.",
    stack: ["Next.js 14", "TypeScript", "NestJS", "PostgreSQL", "Redis", "Socket.IO", "Docker"],
    liveUrl: "https://www.candykr.id.vn/",
    githubUrl: "https://github.com/thyenbvck",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&h=500&fit=crop&auto=format",
    color: "#4f8aff",
    detail: {
      overview: "A complete K-Beauty e-commerce platform built solo from ground up.",
      problem: "Vietnamese consumers lacked a dedicated, trustworthy platform for K-beauty products with local payment support.",
      solution: "Built a full storefront + admin panel with real-time features, local QR payment integration, and mobile-first design.",
      tech: {
        Frontend: "Next.js 14 App Router, TypeScript, Tailwind CSS, Zustand, React Hook Form + Zod",
        Backend: "NestJS, Prisma ORM, PostgreSQL, Redis, Socket.IO",
        Infrastructure: "Docker, GitHub Actions, Argon2 password hashing, BullMQ",
      },
    },
  },
  {
    num: "02",
    name: "TaskFlow AI",
    tagline: "AI-Supported Task Management for Teams",
    desc: "Graduation project \u2014 a collaborative task management system with AI assistance, real-time notifications, OAuth2/OIDC auth via Keycloak, and Kubernetes deployment on Oracle Cloud.",
    stack: ["React.js", "TypeScript", "Spring Boot", "PostgreSQL", "Keycloak", "Docker", "Kubernetes"],
    liveUrl: "https://taskmanagement.duckdns.org/",
    githubUrl: "https://github.com/thyenbvck",
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&h=500&fit=crop&auto=format",
    color: "#8b5cf6",
    detail: {
      overview: "AI-powered collaborative task management platform for engineering teams.",
      problem: "Teams lacked an integrated task tool with AI assistance and enterprise-grade auth.",
      solution: "Built role-based collaboration with Keycloak SSO, Redux RTK Query caching, lazy loading, and Kubernetes orchestration.",
      tech: {
        Frontend: "React.js, TypeScript, Tailwind CSS, Redux Toolkit & RTK Query",
        Backend: "Spring Boot, PostgreSQL, Keycloak (OAuth2/OIDC)",
        Infrastructure: "Docker, Kubernetes, Oracle Cloud",
      },
    },
  },
];

const EXPERIENCE = [
  {
    year: "Jun 2025 \u2013 Apr 2026",
    role: "Fullstack Developer",
    company: "AutomationLand Company",
    location: "Ho Chi Minh City, Vietnam",
    items: [
      "Translated Figma designs into responsive UIs with Atomic Design pattern using React.js, TypeScript, Tailwind CSS, and Shadcn/UI.",
      "Integrated RESTful APIs with backend developers to deliver core business features.",
      "Contributed to Git-based workflows: code reviews, feature development, and bug fixing.",
    ],
    stack: ["React.js", "TypeScript", "Tailwind CSS", "Shadcn/UI"],
  },
  {
    year: "2022 \u2013 2026",
    role: "Computer Science Student",
    company: "HCMUT (Bach Khoa University)",
    location: "Ho Chi Minh City, Vietnam",
    items: [
      "Bachelor of Computer Science \u2014 Software Engineering.",
      "Built multiple full-stack projects applying modern frameworks and cloud deployments.",
      "TOEIC 610 Listening & Reading.",
    ],
    stack: ["Java", "C++", "Algorithms", "System Design"],
  },
];

const AI_LINES = [
  { delay: 0, text: "$ npm run build-future", type: "cmd" },
  { delay: 600, text: "\u2713 LLM integration initialized (Claude API)", type: "ok" },
  { delay: 1200, text: "\u2713 Knowledge base connected (RAG pipeline)", type: "ok" },
  { delay: 1800, text: "\u2713 AI agent workflows configured", type: "ok" },
  { delay: 2400, text: "\u2713 Background jobs via BullMQ ready", type: "ok" },
  { delay: 3000, text: "\u2713 OAuth2 / Keycloak auth layer online", type: "ok" },
  { delay: 3600, text: "", type: "blank" },
  { delay: 3700, text: "SYSTEM STATUS: ONLINE", type: "status" },
  { delay: 4000, text: "\u2588 use ai in work", type: "accent" },
];

const AI_CAPABILITIES = [
  "AI Agents",
  "LLM Integration",
  "RAG Pipelines",
  "AI Automation",
  "Claude CLI / Codex",
  "Data Intelligence",
];

// ─── CURSOR ──────────────────────────────────────────────────────────────────

function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef(0);

  useEffect(() => {
    const onMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + "px";
        dotRef.current.style.top = e.clientY + "px";
      }
    };

    const lerp = (a, b, t) => a + (b - a) * t;

    const tick = () => {
      ringPos.current.x = lerp(ringPos.current.x, mousePos.current.x, 0.12);
      ringPos.current.y = lerp(ringPos.current.y, mousePos.current.y, 0.12);
      if (ringRef.current) {
        ringRef.current.style.left = ringPos.current.x + "px";
        ringRef.current.style.top = ringPos.current.y + "px";
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    const onEnter = (e) => {
      const el = e.target;
      if (el.closest("[data-view]")) {
        ringRef.current?.classList.add("viewing");
      } else if (el.closest("a,button,[data-hover]")) {
        ringRef.current?.classList.add("hovering");
      }
    };
    const onLeave = () => {
      ringRef.current?.classList.remove("hovering", "viewing");
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onEnter);
    document.addEventListener("mouseout", onLeave);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onEnter);
      document.removeEventListener("mouseout", onLeave);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <div id="cursor-dot" ref={dotRef} />
      <div id="cursor-ring" ref={ringRef} />
    </>
  );
}

// ─── MOUSE GRADIENT ──────────────────────────────────────────────────────────

function MouseGradient() {
  const ref = useRef(null);
  useEffect(() => {
    const onMove = (e) => {
      if (ref.current) {
        ref.current.style.left = e.clientX + "px";
        ref.current.style.top = e.clientY + "px";
      }
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  return <div className="mouse-gradient" ref={ref} />;
}

// ─── SCROLL PROGRESS ────────────────────────────────────────────────────────

function ScrollProgress() {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const progress = (doc.scrollTop / (doc.scrollHeight - doc.clientHeight)) * 100;
      setWidth(Math.min(progress, 100));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div className="scroll-progress" style={{ width: `${width}%` }} />;
}

// ─── LOADING SCREEN ──────────────────────────────────────────────────────────

function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const steps = [0, 25, 50, 75, 100];
    let i = 0;
    const tick = () => {
      if (i < steps.length) {
        setProgress(steps[i]);
        i++;
        setTimeout(tick, i === steps.length ? 400 : 350);
      } else {
        setTimeout(() => setDone(true), 200);
      }
    };
    tick();
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{
        background: "#060811",
        transition: done ? "opacity 0.6s ease, transform 0.6s ease" : "",
        opacity: done ? 0 : 1,
        transform: done ? "translateY(-100%)" : "none",
        pointerEvents: done ? "none" : "auto",
      }}
      onTransitionEnd={() => { if (done) onDone(); }}
    >
      <div className="text-center">
        <div
          className="font-display font-black tracking-tight mb-2 text-white"
          style={{ fontSize: "clamp(2rem, 6vw, 4rem)", letterSpacing: "-0.03em" }}
        >
          {PERSON.firstName.toUpperCase()}
        </div>
        <div className="text-xs tracking-[0.3em] text-[#7b8aa0] mb-12 uppercase">
          Full-Stack Developer
        </div>

        <div className="w-48 h-px bg-[#0d1117] relative overflow-hidden mb-6 mx-auto">
          <div
            className="h-full bg-gradient-to-r from-[#4f8aff] to-[#8b5cf6] transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="font-mono text-xs text-[#4f8aff]">
          {String(progress).padStart(2, "0")}%
        </div>
      </div>
    </div>
  );
}

// ─── NAVBAR ─────────────────────────────────────────────────────────────────

function Navbar({ onCommandOpen }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const sections = ["About", "Skills", "Projects", "Experience", "Contact"];

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? "navbar-scrolled" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <button
            className="font-display font-bold text-white tracking-tight text-lg"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            HTB<span className="text-gradient">.</span>
          </button>

          <div className="hidden md:flex items-center gap-8">
            {sections.map((s) => (
              <button
                key={s}
                onClick={() => scrollTo(s)}
                className="text-sm text-[#7b8aa0] hover:text-white transition-colors font-medium"
              >
                {s}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onCommandOpen}
              className="text-[#7b8aa0] hover:text-white transition-colors text-xs font-mono px-2 py-1 border border-[rgba(255,255,255,0.08)] rounded"
            >
              Ctrl+K
            </button>
            <a
              href={`mailto:${PERSON.email}`}
              className="px-4 py-1.5 bg-[#4f8aff] text-white text-sm font-medium rounded-md hover:bg-[#6b9fff] transition-colors"
            >
              Hire Me
            </a>
          </div>

          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-5 flex flex-col gap-1.5 transition-all">
              <span
                className="h-px bg-white transition-all"
                style={{
                  transform: mobileOpen ? "rotate(45deg) translate(0, 4px)" : "none",
                }}
              />
              <span
                className="h-px bg-white transition-all"
                style={{ opacity: mobileOpen ? 0 : 1 }}
              />
              <span
                className="h-px bg-white transition-all"
                style={{
                  transform: mobileOpen ? "rotate(-45deg) translate(0, -4px)" : "none",
                }}
              />
            </div>
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-30 bg-[#060811] flex flex-col items-center justify-center">
          <div className="flex flex-col items-center gap-8">
            {sections.map((s, i) => (
              <button
                key={s}
                onClick={() => scrollTo(s)}
                className="font-display font-black text-4xl text-white hover:text-gradient transition-all"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                {s}
              </button>
            ))}
            <a
              href={`mailto:${PERSON.email}`}
              className="mt-4 px-6 py-2 bg-[#4f8aff] text-white font-medium rounded-md"
            >
              Hire Me
            </a>
          </div>
        </div>
      )}
    </>
  );
}

// ─── HERO ────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center grid-bg overflow-hidden"
      style={{ paddingTop: "64px" }}
    >
      <div
        className="absolute -top-40 -left-40 w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #4f8aff, transparent 70%)" }}
      />
      <div
        className="absolute top-1/3 -right-40 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #8b5cf6, transparent 70%)" }}
      />

      <div
        className="float-code absolute top-20 left-8 font-mono text-[10px] text-white whitespace-pre pointer-events-none hidden lg:block"
        style={{ opacity: 0.06 }}
      >
        {`const dev = {\n  stack: "fullstack",\n  passion: "\u221E"\n}`}
      </div>
      <div
        className="float-code-2 absolute bottom-32 right-12 font-mono text-[10px] text-white whitespace-pre pointer-events-none hidden lg:block"
        style={{ opacity: 0.06 }}
      >
        {`docker build -t\n  htb/app:latest .`}
      </div>
      <div
        className="float-code-3 absolute top-1/2 left-4 font-mono text-[10px] text-white whitespace-pre pointer-events-none hidden xl:block"
        style={{ opacity: 0.05 }}
      >
        {`SELECT * FROM\n  projects\nORDER BY impact`}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <div className="slide-up-1 inline-flex items-center gap-2 px-3 py-1.5 border border-[rgba(34,197,94,0.25)] rounded-full mb-8 bg-[rgba(34,197,94,0.05)]">
          <span className="relative w-2 h-2">
            <span className="pulse-dot absolute inset-0 rounded-full bg-green-500" />
            <span className="w-2 h-2 rounded-full bg-green-500 block" />
          </span>
          <span className="text-xs font-mono text-green-400 tracking-wider">
            AVAILABLE FOR OPPORTUNITIES
          </span>
        </div>

        <div className="overflow-hidden mb-2">
          <div className="slide-up-2 text-[#7b8aa0] font-medium text-lg mb-0">
            Hi, I&apos;m {PERSON.firstName}
          </div>
        </div>

        <div
          className="font-display font-black leading-none tracking-tight mb-6"
          style={{ fontSize: "clamp(3.5rem, 12vw, 9rem)" }}
        >
          <div className="overflow-hidden">
            <div className="slide-up-3 text-white">FULL-STACK</div>
          </div>
          <div className="overflow-hidden">
            <div className="slide-up-4 text-gradient">DEVELOPER</div>
          </div>
        </div>

        <div className="overflow-hidden">
          <p className="slide-up-5 text-[#7b8aa0] text-lg max-w-xl mx-auto leading-relaxed">
            I build scalable web applications,
            modern interfaces and AI-powered products.
          </p>
        </div>

        <div className="slide-up-6 flex flex-wrap items-center justify-center gap-4 mt-10">
          <button
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            className="px-6 py-3 bg-[#4f8aff] text-white font-semibold rounded-lg hover:bg-[#6b9fff] transition-all hover:shadow-lg hover:shadow-[rgba(79,138,255,0.3)] hover:-translate-y-0.5"
          >
            View Projects
          </button>
          <a
            href={`mailto:${PERSON.email}`}
            className="px-6 py-3 border border-[rgba(255,255,255,0.12)] text-white font-semibold rounded-lg hover:border-[rgba(79,138,255,0.4)] hover:bg-[rgba(79,138,255,0.06)] transition-all"
          >
            Contact Me
          </a>
        </div>

        <div className="slide-up-6 mt-16 flex flex-col items-center gap-2 text-[#7b8aa0]">
          <span className="text-xs tracking-widest font-mono">SCROLL TO EXPLORE</span>
          <div className="w-px h-10 bg-gradient-to-b from-[rgba(79,138,255,0.5)] to-transparent" />
        </div>
      </div>
    </section>
  );
}

// ─── REVEAL HOOK ────────────────────────────────────────────────────────────

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll(".reveal").forEach((r) => r.classList.add("visible"));
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// ─── SECTION LABEL ──────────────────────────────────────────────────────────

function SectionLabel({ children }) {
  return (
    <div className="inline-flex items-center gap-2 mb-4">
      <div className="w-4 h-px bg-[#4f8aff]" />
      <span className="font-mono text-xs tracking-[0.2em] text-[#4f8aff] uppercase">{children}</span>
    </div>
  );
}

// ─── ABOUT ──────────────────────────────────────────────────────────────────

function About() {
  const ref = useReveal();

  return (
    <section id="about" className="py-28 max-w-7xl mx-auto px-6" ref={ref}>
      <div className="grid md:grid-cols-2 gap-16 items-start">
        <div>
          <div className="reveal">
            <SectionLabel>About Me</SectionLabel>
          </div>
          <h2
            className="reveal reveal-delay-1 font-display font-black text-white leading-tight mb-6"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "-0.02em" }}
          >
            Building with
            <br />
            <span className="text-gradient">purpose & craft</span>
          </h2>
          <p className="reveal reveal-delay-2 text-[#7b8aa0] leading-relaxed text-base mb-4">
            {PERSON.bio}
          </p>
          <p className="reveal reveal-delay-3 text-[#7b8aa0] leading-relaxed text-base">
            Currently studying Computer Science at{" "}
            <span className="text-white">HCMUT (Bach Khoa University)</span>,
            graduating 2026. TOEIC 610.
          </p>

          <div className="reveal reveal-delay-4 flex gap-4 mt-8">
            <a
              href={PERSON.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 border border-[rgba(255,255,255,0.1)] text-sm text-white rounded-md hover:border-[rgba(79,138,255,0.4)] transition-all font-mono"
            >
              github.com/thyenbvck
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={`reveal reveal-delay-${i + 1} p-6 rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(13,17,23,0.6)]`}
            >
              <div
                className="font-display font-black text-gradient mb-1"
                style={{ fontSize: "clamp(2rem, 5vw, 3rem)" }}
              >
                {stat.value}
              </div>
              <div className="text-sm text-[#7b8aa0]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── TECH STACK ─────────────────────────────────────────────────────────────

function TechStack() {
  const ref = useReveal();
  const [hoveredTech, setHoveredTech] = useState(null);
  const [activeTab, setActiveTab] = useState("Frontend");

  const tabs = Object.keys(TECH_STACK);

  return (
    <section id="skills" className="py-28 border-t border-[rgba(255,255,255,0.04)]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="reveal mb-4">
          <SectionLabel>Tech Stack</SectionLabel>
        </div>
        <h2
          className="reveal reveal-delay-1 font-display font-black text-white mb-10"
          style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "-0.02em" }}
        >
          Tools I build with
        </h2>

        <div className="reveal reveal-delay-2 flex gap-2 mb-8 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab
                  ? "bg-[#4f8aff] text-white"
                  : "border border-[rgba(255,255,255,0.08)] text-[#7b8aa0] hover:text-white hover:border-[rgba(79,138,255,0.3)]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="reveal reveal-delay-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {TECH_STACK[activeTab].map((tech) => (
            <div
              key={tech.name}
              className="tech-card p-4 rounded-xl relative"
              onMouseEnter={() => setHoveredTech(tech.name)}
              onMouseLeave={() => setHoveredTech(null)}
              data-hover=""
            >
              <div className="font-semibold text-white text-sm mb-1">{tech.name}</div>
              <div
                className="text-xs text-[#7b8aa0] transition-all duration-200"
                style={{
                  opacity: hoveredTech === tech.name ? 1 : 0.6,
                  transform: hoveredTech === tech.name ? "translateY(0)" : "translateY(2px)",
                }}
              >
                {tech.desc}
              </div>
              {hoveredTech === tech.name && (
                <div className="absolute -bottom-1 left-0 right-0 text-center">
                  <span className="text-[10px] font-mono text-[#4f8aff] bg-[rgba(79,138,255,0.1)] px-2 py-0.5 rounded">
                    {tech.count}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── PROJECT MODAL ───────────────────────────────────────────────────────────

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      <div
        className="relative z-10 glass rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-48 overflow-hidden rounded-t-2xl">
          <img
            src={project.image}
            alt={project.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
            aria-label="Close"
          >
            &#10005;
          </button>
        </div>

        <div className="p-8">
          <div className="font-mono text-xs text-[#4f8aff] mb-2">PROJECT {project.num}</div>
          <h3 className="font-display font-black text-white text-3xl mb-1">{project.name}</h3>
          <p className="text-[#7b8aa0] mb-6">{project.tagline}</p>

          <div className="space-y-4">
            {[
              { label: "Overview", text: project.detail.overview },
              { label: "Problem", text: project.detail.problem },
              { label: "Solution", text: project.detail.solution },
            ].map((item) => (
              <div key={item.label}>
                <div className="text-xs font-mono text-[#4f8aff] tracking-wider mb-1 uppercase">
                  {item.label}
                </div>
                <p className="text-[#b0bec5] text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-3">
            <div className="text-xs font-mono text-[#4f8aff] tracking-wider uppercase">Tech Stack</div>
            {Object.entries(project.detail.tech).map(([layer, desc]) => (
              <div key={layer} className="text-sm">
                <span className="text-white font-medium">{layer}: </span>
                <span className="text-[#7b8aa0]">{desc}</span>
              </div>
            ))}
          </div>

          <div className="flex gap-3 mt-8">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2.5 bg-[#4f8aff] text-white text-center font-medium rounded-lg hover:bg-[#6b9fff] transition-colors"
            >
              Live Demo &#8599;
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2.5 border border-[rgba(255,255,255,0.12)] text-white text-center font-medium rounded-lg hover:border-[rgba(79,138,255,0.3)] transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PROJECTS ────────────────────────────────────────────────────────────────

function Projects() {
  const ref = useReveal();
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-28 border-t border-[rgba(255,255,255,0.04)]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="reveal mb-4">
          <SectionLabel>Featured Projects</SectionLabel>
        </div>
        <h2
          className="reveal reveal-delay-1 font-display font-black text-white mb-4"
          style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "-0.02em" }}
        >
          Things I&apos;ve built
        </h2>
        <p className="reveal reveal-delay-2 text-[#7b8aa0] mb-12 max-w-lg">
          Production projects that solve real problems — designed, built, and deployed end-to-end.
        </p>

        <div className="grid lg:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => (
            <div
              key={project.num}
              className={`reveal reveal-delay-${i + 1} project-card rounded-2xl cursor-pointer`}
              onClick={() => setSelectedProject(project)}
              data-view=""
            >
              <div className="relative h-56 overflow-hidden rounded-t-2xl">
                <img
                  src={project.image}
                  alt={project.name}
                  className="project-img w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] via-transparent to-transparent" />
                <div className="absolute top-4 left-4 font-mono text-xs text-white/40">
                  {project.num}
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-display font-black text-white text-2xl mb-1">{project.name}</h3>
                <p className="text-[#4f8aff] text-sm mb-3">{project.tagline}</p>
                <p className="text-[#7b8aa0] text-sm leading-relaxed mb-5">{project.desc}</p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.stack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs font-mono border border-[rgba(255,255,255,0.08)] text-[#7b8aa0] rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 5 && (
                    <span className="px-2.5 py-1 text-xs font-mono text-[#7b8aa0]">
                      +{project.stack.length - 5} more
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[#4f8aff] hover:text-white transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Live Demo &#8599;
                  </a>
                  <span className="text-[rgba(255,255,255,0.1)]">|</span>
                  <button
                    className="text-sm font-medium text-[#7b8aa0] hover:text-white transition-colors"
                    onClick={(e) => { e.stopPropagation(); setSelectedProject(project); }}
                  >
                    Details &rarr;
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}

// ─── EXPERIENCE ──────────────────────────────────────────────────────────────

function Experience() {
  const ref = useReveal();
  const lineRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && lineRef.current) {
          lineRef.current.classList.add("visible");
        }
      },
      { threshold: 0.2 }
    );
    if (lineRef.current?.parentElement) obs.observe(lineRef.current.parentElement);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="experience" className="py-28 border-t border-[rgba(255,255,255,0.04)]" ref={ref}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="reveal mb-4">
          <SectionLabel>Experience</SectionLabel>
        </div>
        <h2
          className="reveal reveal-delay-1 font-display font-black text-white mb-16"
          style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "-0.02em" }}
        >
          Where I&apos;ve worked
        </h2>

        <div className="relative">
          <div className="timeline-line" ref={lineRef} style={{ height: "0" }} />

          <div className="space-y-12">
            {EXPERIENCE.map((exp, i) => (
              <div
                key={exp.company}
                className={`reveal reveal-delay-${i + 1} grid md:grid-cols-2 gap-8 items-start`}
              >
                <div className={i % 2 === 0 ? "md:text-right" : "md:col-start-2 md:row-start-1"}>
                  <div className="font-mono text-xs text-[#4f8aff] mb-2 tracking-wider">
                    {exp.year}
                  </div>
                  <div className="font-display font-bold text-white text-xl mb-1">{exp.role}</div>
                  <div className="text-[#7b8aa0] text-sm">{exp.company}</div>
                  <div className="text-[#4b5563] text-xs mt-1">{exp.location}</div>
                </div>

                <div
                  className={
                    i % 2 === 0
                      ? "md:col-start-2 md:row-start-1"
                      : "md:col-start-1 md:row-start-1"
                  }
                >
                  <div className="glass p-5 rounded-xl">
                    <ul className="space-y-2">
                      {exp.items.map((item, j) => (
                        <li key={j} className="text-sm text-[#7b8aa0] leading-relaxed flex gap-2">
                          <span className="text-[#4f8aff] mt-0.5 flex-shrink-0">&mdash;</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {exp.stack.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-mono px-2 py-0.5 border border-[rgba(79,138,255,0.2)] text-[#4f8aff] rounded"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── AI TERMINAL SECTION ─────────────────────────────────────────────────────

function AISection() {
  const ref = useReveal();
  const termRef = useRef(null);
  const [lines, setLines] = useState([]);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (termRef.current) obs.observe(termRef.current);
    return () => obs.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    AI_LINES.forEach((line) => {
      setTimeout(() => setLines((prev) => [...prev, line]), line.delay);
    });
  }, [started]);

  return (
    <section className="py-28 border-t border-[rgba(255,255,255,0.04)]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="reveal mb-4">
              <SectionLabel>AI Engineering</SectionLabel>
            </div>
            <h2
              className="reveal reveal-delay-1 font-display font-black text-white mb-6"
              style={{ fontSize: "clamp(2rem, 5vw, 3rem)", letterSpacing: "-0.02em" }}
            >
              Building with
              <br />
              <span className="text-gradient">AI at the core</span>
            </h2>
            <p className="reveal reveal-delay-2 text-[#7b8aa0] leading-relaxed mb-8">
              Beyond CRUD apps — integrating LLMs, building intelligent workflows,
              and using AI tools like Claude CLI and Codex as part of my daily development process.
            </p>

            <div className="reveal reveal-delay-3 grid grid-cols-2 gap-3">
              {AI_CAPABILITIES.map((cap) => (
                <div
                  key={cap}
                  className="flex items-center gap-2 text-sm text-[#7b8aa0] p-3 border border-[rgba(255,255,255,0.06)] rounded-lg bg-[rgba(13,17,23,0.5)] hover:border-[rgba(79,138,255,0.2)] hover:text-white transition-all"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4f8aff] flex-shrink-0" />
                  {cap}
                </div>
              ))}
            </div>
          </div>

          <div className="reveal reveal-delay-2" ref={termRef}>
            <div className="glass rounded-xl overflow-hidden font-mono text-sm">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-[rgba(255,255,255,0.06)]">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
                <span className="ml-2 text-xs text-[#7b8aa0]">terminal</span>
              </div>
              <div className="p-5 min-h-[240px]">
                {lines.map((line, i) => (
                  <div key={i} className="mb-1">
                    {line.type === "blank" ? (
                      <br />
                    ) : line.type === "cmd" ? (
                      <span className="text-[#7b8aa0]">{line.text}</span>
                    ) : line.type === "status" ? (
                      <span className="text-[#4f8aff] font-semibold">{line.text}</span>
                    ) : line.type === "accent" ? (
                      <span className="text-[#4f8aff]">{line.text}</span>
                    ) : (
                      <span className="text-green-400">{line.text}</span>
                    )}
                  </div>
                ))}
                {started && lines.length < AI_LINES.length && (
                  <span className="cursor-blink text-[#7b8aa0]">{"\u2588"}</span>
                )}
                {lines.length === AI_LINES.length && (
                  <span className="cursor-blink text-[#4f8aff]">{"\u2588"}</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT ────────────────────────────────────────────────────────────────

function Contact() {
  const ref = useReveal();

  return (
    <section id="contact" className="py-28 border-t border-[rgba(255,255,255,0.04)]" ref={ref}>
      <div className="max-w-5xl mx-auto px-6 text-center">
        <div className="reveal mb-6">
          <SectionLabel>Contact</SectionLabel>
        </div>

        <h2
          className="reveal reveal-delay-1 font-display font-black text-white leading-tight mb-6"
          style={{ fontSize: "clamp(3rem, 10vw, 7rem)", letterSpacing: "-0.03em", lineHeight: "0.95" }}
        >
          LET&apos;S BUILD
          <br />
          <span className="text-gradient">SOMETHING</span>
          <br />
          GREAT.
        </h2>

        <p className="reveal reveal-delay-2 text-[#7b8aa0] text-lg mb-10">
          Have a project in mind? Let&apos;s talk.
        </p>

        <div className="reveal reveal-delay-3 flex flex-wrap justify-center gap-4">
          <a
            href={`mailto:${PERSON.email}`}
            className="px-8 py-3.5 bg-[#4f8aff] text-white font-semibold rounded-xl hover:bg-[#6b9fff] transition-all hover:shadow-lg hover:shadow-[rgba(79,138,255,0.3)] hover:-translate-y-0.5 text-sm"
          >
            Email Me &#8599;
          </a>
          <a
            href={PERSON.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 border border-[rgba(255,255,255,0.1)] text-white font-semibold rounded-xl hover:border-[rgba(79,138,255,0.3)] hover:bg-[rgba(79,138,255,0.06)] transition-all text-sm"
          >
            GitHub
          </a>
          <a
            href={PERSON.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 border border-[rgba(255,255,255,0.1)] text-white font-semibold rounded-xl hover:border-[rgba(79,138,255,0.3)] hover:bg-[rgba(79,138,255,0.06)] transition-all text-sm"
          >
            LinkedIn
          </a>
        </div>

        <div className="reveal reveal-delay-4 mt-12 text-[#4b5563] text-sm font-mono">
          {PERSON.email}
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ─────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="py-8 border-t border-[rgba(255,255,255,0.04)]">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="font-display font-bold text-white">
          HTB<span className="text-gradient">.</span>
        </div>
        <div className="text-xs text-[#4b5563] font-mono">
          &copy; 2026 Hoang Thien Bach &middot; Built with React + Tailwind
        </div>
        <div className="flex gap-4">
          <a
            href={PERSON.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[#7b8aa0] hover:text-white transition-colors font-mono"
          >
            GitHub
          </a>
          <a
            href={`mailto:${PERSON.email}`}
            className="text-xs text-[#7b8aa0] hover:text-white transition-colors font-mono"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}

// ─── COMMAND PALETTE ─────────────────────────────────────────────────────────

function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState("");
  const [devMode, setDevMode] = useState(false);

  const commands = [
    { label: "Go to Projects", action: () => { document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); onClose(); } },
    { label: "Go to About", action: () => { document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }); onClose(); } },
    { label: "Go to Experience", action: () => { document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" }); onClose(); } },
    { label: "Open GitHub", action: () => { window.open(PERSON.githubUrl, "_blank"); onClose(); } },
    { label: "Send Email", action: () => { window.location.href = `mailto:${PERSON.email}`; onClose(); } },
  ];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") { onClose(); setQuery(""); setDevMode(false); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleInput = (val) => {
    setQuery(val);
    if (val.trim() === "sudo hire-me") {
      setDevMode(true);
      setQuery("");
    }
  };

  const filtered = commands.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-28 px-6" onClick={onClose}>
      <div
        className="palette-enter glass rounded-2xl w-full max-w-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          autoFocus
          type="text"
          value={query}
          onChange={(e) => handleInput(e.target.value)}
          placeholder="Search... (try 'sudo hire-me')"
          className="w-full bg-transparent px-5 py-4 text-white placeholder-[#4b5563] font-mono text-sm outline-none border-b border-[rgba(255,255,255,0.06)]"
        />

        {devMode ? (
          <div className="p-5 font-mono text-sm">
            <div className="text-green-400 mb-1">{"\u2713"} Candidate detected</div>
            <div className="text-green-400 mb-1">{"\u2713"} Skills verified</div>
            <div className="text-green-400 mb-1">{"\u2713"} Portfolio scanned</div>
            <div className="mt-3 text-[#4f8aff] font-semibold">STATUS: LET&apos;S TALK</div>
            <a
              href={`mailto:${PERSON.email}`}
              className="mt-3 inline-block text-[#7b8aa0] underline text-xs hover:text-white"
            >
              {PERSON.email}
            </a>
          </div>
        ) : (
          <div className="py-2">
            {filtered.map((cmd) => (
              <button
                key={cmd.label}
                onClick={cmd.action}
                className="w-full px-5 py-3 text-left text-sm text-[#7b8aa0] hover:text-white hover:bg-[rgba(79,138,255,0.08)] transition-colors flex items-center gap-3"
              >
                <span className="text-[#4f8aff] text-xs">&rarr;</span>
                {cmd.label}
              </button>
            ))}
          </div>
        )}

        <div className="px-5 py-2 border-t border-[rgba(255,255,255,0.04)] text-[10px] text-[#4b5563] font-mono">
          ESC to close
        </div>
      </div>
    </div>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <LoadingScreen onDone={() => setLoaded(true)} />

      {loaded && (
        <>
          <CustomCursor />
          <MouseGradient />
          <ScrollProgress />
          <Navbar onCommandOpen={() => setCmdOpen(true)} />

          <main>
            <Hero />
            <About />
            <TechStack />
            <Projects />
            <Experience />
            <AISection />
            <Contact />
          </main>

          <Footer />
          <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
        </>
      )}
    </>
  );
}
