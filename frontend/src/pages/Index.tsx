// import Navbar from "@/components/Navbar";
// import HeroSection from "@/components/HeroSection";
// import AboutSection from "@/components/AboutSection";
// import SkillsSection from "@/components/SkillsSection";
// import ProjectsSection from "@/components/ProjectsSection";
// import ServicesSection from "@/components/ServicesSection";
// import ContactSection from "@/components/ContactSection";
// import Footer from "@/components/Footer";

// const Index = () => {
//   return (
//     <main className="min-h-screen bg-background">
//       {/* <Navbar /> */}
//       <HeroSection />
//       <AboutSection />
//       <SkillsSection />
//       <ProjectsSection />
//       <ServicesSection />
//       <ContactSection />
//       {/* <Footer /> */}
//     </main>
//   );
// };

// export default Index;

import { useEffect, useState, useRef, useCallback } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ServicesSection from "@/components/ServicesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

// ─── Design tokens (same as all sections) ────────────────────────────────────
const ACCENT     = "hsl(266 15% 50%)";
const ACCENT_RGB = "139,109,168";

// ─── Section registry ─────────────────────────────────────────────────────────
const SECTIONS = [
  { id: "accueil",     label: "Accueil",      num: "00" },
  { id: "apropos",     label: "À propos",     num: "01" },
  { id: "competences", label: "Compétences",  num: "02" },
  { id: "projets",     label: "Projets",      num: "03" },
  { id: "services",    label: "Services",     num: "04" },
  { id: "contact",     label: "Contact",      num: "05" },
];

// ─── Progress bar at top ──────────────────────────────────────────────────────
const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? window.scrollY / h : 0);
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[100] h-[2px] origin-left"
      style={{
        background: `linear-gradient(90deg, ${ACCENT}, hsl(200 60% 50%))`,
        scaleX: progress,
        transformOrigin: "left",
        boxShadow: `0 0 12px rgba(${ACCENT_RGB},0.6)`,
      }}
    />
  );
};

// ─── Side section nav dots ────────────────────────────────────────────────────
const SectionNav = ({ activeId }: { activeId: string }) => {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-end gap-3">
      {SECTIONS.map((s, i) => {
        const isActive = activeId === s.id;
        const isHov    = hovered === s.id;

        return (
          <motion.a
            key={s.id}
            href={`#${s.id}`}
            aria-label={s.label}
            onHoverStart={() => setHovered(s.id)}
            onHoverEnd={() => setHovered(null)}
            className="flex items-center gap-3 group"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 + i * 0.07 }}
          >
            {/* Label tooltip */}
            <AnimatePresence>
              {isHov && (
                <motion.span
                  className="text-xs font-mono px-2.5 py-1 rounded-lg pointer-events-none"
                  style={{
                    background: "hsl(230 20% 13%)",
                    color: "hsl(0 0% 80%)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    whiteSpace: "nowrap",
                  }}
                  initial={{ opacity: 0, x: 8, scale: 0.92 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 8, scale: 0.92 }}
                  transition={{ duration: 0.15 }}
                >
                  <span style={{ color: ACCENT }}>{s.num}</span> {s.label}
                </motion.span>
              )}
            </AnimatePresence>

            {/* Dot */}
            <motion.div
              className="relative flex items-center justify-center"
              style={{ width: 24, height: 24 }}
              animate={isActive ? { scale: 1 } : { scale: 0.85 }}
            >
              {/* Outer ring — only on active */}
              {isActive && (
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{ border: `1.5px solid ${ACCENT}`, opacity: 0.5 }}
                  layoutId="dot-ring"
                  transition={{ type: "spring", stiffness: 300, damping: 28 }}
                />
              )}
              {/* Inner dot */}
              <motion.div
                className="rounded-full"
                style={{
                  width:      isActive ? 8 : isHov ? 6 : 4,
                  height:     isActive ? 8 : isHov ? 6 : 4,
                  background: isActive ? ACCENT : isHov ? `rgba(${ACCENT_RGB},0.7)` : "hsl(0 0% 60%)",
                  boxShadow:  isActive ? `0 0 10px rgba(${ACCENT_RGB},0.7)` : "none",
                }}
                animate={{
                  width:  isActive ? 8 : isHov ? 6 : 4,
                  height: isActive ? 8 : isHov ? 6 : 4,
                }}
                transition={{ duration: 0.2 }}
              />
            </motion.div>
          </motion.a>
        );
      })}
    </div>
  );
};

// ─── Section counter (bottom-left) ───────────────────────────────────────────
const SectionCounter = ({ activeId }: { activeId: string }) => {
  const idx = SECTIONS.findIndex(s => s.id === activeId);
  const current = SECTIONS[idx] ?? SECTIONS[0];

  return (
    <motion.div
      className="fixed bottom-8 left-6 z-50 hidden lg:flex flex-col gap-1"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1 }}
    >
      {/* Current section number + name */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeId}
          className="flex items-center gap-2"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25 }}
        >
          <span
            className="text-xs font-mono"
            style={{ color: ACCENT }}
          >
            {current.num}
          </span>
          <span
            className="w-8 h-[1px]"
            style={{ background: `rgba(${ACCENT_RGB},0.4)` }}
          />
          <span className="text-xs text-muted-foreground tracking-widest uppercase">
            {current.label}
          </span>
        </motion.div>
      </AnimatePresence>

      {/* Progress fraction */}
      <div className="flex items-center gap-1 mt-0.5">
        <span className="text-[10px] font-mono" style={{ color: ACCENT }}>
          {String(idx + 1).padStart(2, "0")}
        </span>
        <span className="text-[10px] text-muted-foreground font-mono">/</span>
        <span className="text-[10px] text-muted-foreground font-mono">
          {String(SECTIONS.length).padStart(2, "0")}
        </span>
      </div>
    </motion.div>
  );
};

// ─── Scroll-speed trail cursor ────────────────────────────────────────────────
const ScrollTrail = () => {
  const [lines, setLines] = useState<{ id: number; y: number; vx: number }[]>([]);
  const lastY = useRef(0);
  const idRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const dy = Math.abs(window.scrollY - lastY.current);
      lastY.current = window.scrollY;
      if (dy < 4) return;                    // only at decent speed
      const id = idRef.current++;
      const vx = (Math.random() - 0.5) * 60; // random horizontal drift
      setLines(p => [...p.slice(-6), { id, y: window.scrollY + window.innerHeight / 2, vx }]);
      setTimeout(() => setLines(p => p.filter(l => l.id !== id)), 900);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {lines.map(l => (
        <motion.div
          key={l.id}
          className="absolute left-1/2 w-px"
          style={{
            top: l.y,
            background: `linear-gradient(to bottom, rgba(${ACCENT_RGB},0.5), transparent)`,
          }}
          initial={{ height: 0, x: l.vx, opacity: 0.6 }}
          animate={{ height: 80, x: l.vx * 1.4, opacity: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
        />
      ))}
    </div>
  );
};

// ─── 3D perspective section wrapper ──────────────────────────────────────────
const SectionReveal = ({ children, id }: { children: React.ReactNode; id: string }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
    style={{ willChange: "transform, opacity" }}
  >
    {children}
  </motion.section>
);

// ─── Mouse-driven global spotlight ───────────────────────────────────────────
const GlobalSpotlight = () => {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 60, damping: 20 });
  const sy = useSpring(y, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const h = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY); };
    window.addEventListener("mousemove", h, { passive: true });
    return () => window.removeEventListener("mousemove", h);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 pointer-events-none z-0"
      style={{
        background: `radial-gradient(circle 420px at ${sx}px ${sy}px, rgba(${ACCENT_RGB},0.032), transparent 70%)`,
      }}
    />
  );
};

// ─── Keyboard shortcut hint ───────────────────────────────────────────────────
const KeyHint = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const id = setTimeout(() => setVisible(false), 4500);
    return () => clearTimeout(id);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-8 right-6 z-50 hidden lg:flex items-center gap-2 px-3 py-2 rounded-xl text-xs"
          style={{
            background: "hsl(230 20% 13%)",
            border: "1px solid rgba(255,255,255,0.07)",
            color: "hsl(0 0% 55%)",
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.4 }}
        >
          <kbd className="px-1.5 py-0.5 rounded text-[10px] font-mono"
            style={{ background: "rgba(255,255,255,0.08)", color: "hsl(0 0% 70%)" }}>↑↓</kbd>
          <span>naviguer</span>
          <span className="mx-1 opacity-30">·</span>
          <kbd className="px-1.5 py-0.5 rounded text-[10px] font-mono"
            style={{ background: "rgba(255,255,255,0.08)", color: "hsl(0 0% 70%)" }}>Tab</kbd>
          <span>sauter</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// ─── Main page ────────────────────────────────────────────────────────────────
const Index = () => {
  const [activeId, setActiveId] = useState("accueil");

  // IntersectionObserver — track active section
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) setActiveId(e.target.id);
        });
      },
      { threshold: 0.35 }
    );
    SECTIONS.forEach(s => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  // Keyboard section jump (↑↓ arrows)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const idx = SECTIONS.findIndex(s => s.id === activeId);
      if (e.key === "ArrowDown" && idx < SECTIONS.length - 1) {
        e.preventDefault();
        document.getElementById(SECTIONS[idx + 1].id)?.scrollIntoView({ behavior: "smooth" });
      }
      if (e.key === "ArrowUp" && idx > 0) {
        e.preventDefault();
        document.getElementById(SECTIONS[idx - 1].id)?.scrollIntoView({ behavior: "smooth" });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeId]);

  return (
    <>
      {/* ── Global scroll chrome ── */}
      <ScrollProgress />
      <GlobalSpotlight />
      <ScrollTrail />
      <SectionNav activeId={activeId} />
      <SectionCounter activeId={activeId} />
      <KeyHint />

      {/* ── Page ── */}
      <main className="min-h-screen bg-background relative">
        {/* <Navbar /> */}

        {/* Each section gets a reveal wrapper so IntersectionObserver can detect the id */}
        <div id="accueil">
          <HeroSection />
        </div>

        <div id="apropos">
          <motion.div
            initial={{ opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <AboutSection />
          </motion.div>
        </div>

        <div id="competences">
          <motion.div
            initial={{ opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <SkillsSection />
          </motion.div>
        </div>

        <div id="projets">
          <motion.div
            initial={{ opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <ProjectsSection />
          </motion.div>
        </div>

        <div id="services">
          <motion.div
            initial={{ opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <ServicesSection />
          </motion.div>
        </div>

        <div id="contact">
          <motion.div
            initial={{ opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <ContactSection />
          </motion.div>
        </div>

        {/* <Footer /> */}
      </main>
    </>
  );
};

export default Index;