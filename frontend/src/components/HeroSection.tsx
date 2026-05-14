import { ArrowRight } from "lucide-react";
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { useRef, useEffect, useState, useCallback } from "react";
import { HeroDecorations } from "@/components/SceneDecorations";
import { HeroBackground } from "@/components/SectionBackgrounds";

// ─── Constants ────────────────────────────────────────────────────────────────
const WORDS = [
  { text: "expériences", color: "hsl(266 15% 50%)", rgb: "139,109,168", glow: "hsla(266,40%,65%,0.22)" },
  { text: "interfaces",  color: "hsl(200 60% 44%)", rgb: "45,140,170",  glow: "hsla(200,60%,60%,0.20)" },
  { text: "solutions",   color: "hsl(142 50% 38%)", rgb: "49,153,90",   glow: "hsla(142,50%,55%,0.20)" },
  { text: "applications",color: "hsl(38 80% 44%)",  rgb: "200,140,20",  glow: "hsla(38,80%,60%,0.20)"  },
];

const TYPING_SPEED   = 85;
const DELETING_SPEED = 38;
const PAUSE_AFTER    = 2000;
const PAUSE_BEFORE   = 260;

// ─── Typing hook ──────────────────────────────────────────────────────────────
function useTypingEffect() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [phase, setPhase] = useState<"typing"|"pausing"|"deleting"|"waiting">("typing");

  const tick = useCallback(() => {
    const full = WORDS[wordIndex].text;
    if (phase === "typing") {
      if (displayed.length < full.length) setDisplayed(full.slice(0, displayed.length + 1));
      else setPhase("pausing");
    } else if (phase === "pausing") {
      setPhase("deleting");
    } else if (phase === "deleting") {
      if (displayed.length > 0) setDisplayed(displayed.slice(0, -1));
      else { setPhase("waiting"); setWordIndex(i => (i + 1) % WORDS.length); }
    } else {
      setPhase("typing");
    }
  }, [displayed, phase, wordIndex]);

  useEffect(() => {
    const delay = phase === "pausing" ? PAUSE_AFTER : phase === "waiting" ? PAUSE_BEFORE : phase === "deleting" ? DELETING_SPEED : TYPING_SPEED;
    const id = setTimeout(tick, delay);
    return () => clearTimeout(id);
  }, [tick, phase]);

  return { displayed, word: WORDS[wordIndex], phase };
}

// ─── Animated counter ─────────────────────────────────────────────────────────
function useCounter(target: number, duration = 1600) {
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started) return;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(ease * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [started, target, duration]);

  return { value, start: () => setStarted(true) };
}

// ─── Stat with animated counter ───────────────────────────────────────────────
const AnimatedStat = ({ val, label, color }: { val: string; label: string; color: string }) => {
  const num = parseInt(val.replace(/\D/g, "")) || 0;
  const prefix = val.startsWith("+") ? "+" : "";
  const suffix = val.endsWith("%") ? "%" : "";
  const { value, start } = useCounter(num, 1600);

  return (
    <motion.div className="text-center" onViewportEnter={start} viewport={{ once: true }}>
      <div className="font-display text-2xl font-medium" style={{ color }}>
        {prefix}{value}{suffix}
      </div>
      <div className="text-xs text-muted-foreground mt-1">{label}</div>
    </motion.div>
  );
};

// ─── Word-by-word reveal ──────────────────────────────────────────────────────
const RevealText = ({ text, delay = 0 }: { text: string; delay?: number }) => (
  <>
    {text.split(" ").map((word, i) => (
      <span key={i} style={{ display: "inline-block", overflow: "hidden", marginRight: "0.28em" }}>
        <motion.span
          style={{ display: "inline-block" }}
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ delay: delay + i * 0.09, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {word}
        </motion.span>
      </span>
    ))}
  </>
);

// ─── Floating orb ─────────────────────────────────────────────────────────────
const FloatingOrb = ({ x, y, size, color, delay }: any) => (
  <motion.div
    className="absolute rounded-full pointer-events-none"
    style={{ left: x, top: y, width: size, height: size, background: color, filter: "blur(70px)" }}
    animate={{ y: [0, -30, 0], x: [0, 14, 0], scale: [1, 1.1, 1] }}
    transition={{ duration: 7 + delay, repeat: Infinity, ease: "easeInOut", delay }}
  />
);

// ─── 3D tilt card with specular ───────────────────────────────────────────────
const GlowCard = ({ children, className = "" }: any) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [12, -12]);
  const rotateY = useTransform(x, [-100, 100], [-12, 12]);
  const springRotateX = useSpring(rotateX, { stiffness: 120, damping: 18 });
  const springRotateY = useSpring(rotateY, { stiffness: 120, damping: 18 });
  const glowX = useTransform(x, [-100, 100], [0, 100]);
  const glowY = useTransform(y, [-100, 100], [0, 100]);
  const specular = useTransform([glowX, glowY],
    ([gx, gy]: number[]) => `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.09) 0%, transparent 58%)`
  );

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };
  const handleLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{ rotateX: springRotateX, rotateY: springRotateY, transformStyle: "preserve-3d", perspective: 1000 }}
      className={className}
    >
      <motion.div className="absolute inset-0 rounded-3xl pointer-events-none z-10" style={{ background: specular }} />
      {children}
    </motion.div>
  );
};

// ─── Magnetic button ──────────────────────────────────────────────────────────
const MagneticBtn = ({ href, children, style = {}, className = "" }: any) => {
  const ref = useRef<HTMLAnchorElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 180, damping: 16 });
  const sy = useSpring(my, { stiffness: 180, damping: 16 });

  const move = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left - r.width / 2) * 0.28);
    my.set((e.clientY - r.top - r.height / 2) * 0.28);
  };
  const leave = () => { mx.set(0); my.set(0); };

  return (
    <motion.a ref={ref} href={href} onMouseMove={move} onMouseLeave={leave}
      style={{ x: sx, y: sy, ...style }} whileTap={{ scale: 0.96 }} className={className}>
      {children}
    </motion.a>
  );
};

// ─── Particle ─────────────────────────────────────────────────────────────────
const Particle = ({ x, y, color }: { x: number; y: number; color: string }) => {
  const dx = (Math.random() - 0.5) * 44;
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{ left: x, top: y, width: 3, height: 3, background: color }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: [0, 1.6, 0], opacity: [0, 0.8, 0], y: [0, -55], x: [0, dx] }}
      transition={{ duration: 1.1, ease: "easeOut" }}
    />
  );
};

// ─── HeroSection ──────────────────────────────────────────────────────────────
const HeroSection = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
  const { displayed, word, phase } = useTypingEffect();
  const prevLen = useRef(0);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number }[]>([]);
  const particleId = useRef(0);

  // Spawn particle on each new typed char
  useEffect(() => {
    if (displayed.length > prevLen.current && cursorRef.current) {
      const cRect = cursorRef.current.getBoundingClientRect();
      const sRect = cursorRef.current.closest("section")?.getBoundingClientRect();
      if (cRect && sRect) {
        const id = particleId.current++;
        setParticles(p => [...p.slice(-14), { id, x: cRect.left - sRect.left, y: cRect.top - sRect.top }]);
        setTimeout(() => setParticles(p => p.filter(pt => pt.id !== id)), 1200);
      }
    }
    prevLen.current = displayed.length;
  }, [displayed]);

  // Parallax mouse
  useEffect(() => {
    const h = (e: MouseEvent) => setMousePos({
      x: (e.clientX / window.innerWidth - 0.5) * 20,
      y: (e.clientY / window.innerHeight - 0.5) * 20,
    });
    window.addEventListener("mousemove", h);
    return () => window.removeEventListener("mousemove", h);
  }, []);

  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "hsl(40 30% 97%)" }}
    >
    {/* <HeroBackground/> */}
    <HeroDecorations />

      {/* Dynamic glow synced to word color */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ background: `radial-gradient(ellipse 55% 45% at 72% 50%, ${word.glow}, transparent 70%)` }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />

      {/* Orbs — second one synced */}
      <FloatingOrb x="5%"  y="10%" size={320} color="hsla(266,40%,70%,0.12)" delay={0} />
      <FloatingOrb x="68%" y="4%"  size={260} color={word.glow}               delay={2} />
      <FloatingOrb x="78%" y="58%" size={360} color="hsla(266,30%,60%,0.08)" delay={1} />
      <FloatingOrb x="8%"  y="68%" size={210} color="hsla(330,40%,70%,0.07)" delay={3} />

      {/* Parallax dot grid */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(266 15% 60% / 0.10) 1px, transparent 0)`,
          backgroundSize: "50px 50px",
          x: mousePos.x * 0.3,
          y: mousePos.y * 0.3,
        }}
      />

      {/* Diagonal accent lines — color synced */}
      {[
        { top: "20%", right: "-5%", width: "60%", op: 0.28 },
        { bottom: "30%", left: "-5%", width: "50%", op: 0.16 },
      ].map((s, i) => (
        <div key={i} className="absolute pointer-events-none" style={{
          ...s, height: "1px",
          background: `linear-gradient(90deg, transparent, rgba(${word.rgb},${s.op}), transparent)`,
          transform: "rotate(-15deg)",
          transition: "background 0.8s ease",
        }} />
      ))}

      {/* Typing particles */}
      {particles.map(pt => (
        <Particle key={pt.id} x={pt.x} y={pt.y} color={word.color} />
      ))}

      {/* ── Main layout ── */}
      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-12 pt-20">

        {/* ── RIGHT: 3D card ── */}
        <motion.div
          className="w-full md:w-1/2 flex justify-center"
          initial={isMobile ? false : { x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <GlowCard className="relative">
            {/* Live badge */}
            <motion.div
              className="absolute -top-6 -right-6 px-4 py-2 rounded-full text-xs font-medium z-20 flex items-center gap-2"
              style={{ background: "hsl(266 15% 50%)", color: "white", boxShadow: "0 8px 32px hsl(266 15% 50% / 0.4)" }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <motion.span
                className="w-1.5 h-1.5 rounded-full bg-green-400"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              />
              Disponible maintenant
            </motion.div>

            {/* Card body */}
            <div className="relative rounded-3xl overflow-hidden" style={{
              background: "linear-gradient(135deg, hsl(266 15% 60% / 0.08), hsl(200 30% 70% / 0.05))",
              border: "1px solid hsl(266 15% 60% / 0.2)",
              backdropFilter: "blur(20px)",
              boxShadow: "0 30px 80px hsl(266 15% 40% / 0.15), inset 0 1px 0 hsl(0 0% 100% / 0.1)",
              padding: "2px",
            }}>
              <div className="rounded-3xl overflow-hidden" style={{ background: "linear-gradient(135deg, hsl(40 30% 97%), hsl(40 20% 93%))" }}>
                {/* Code block */}
                <div className="p-6" style={{ background: "hsl(230 20% 15%)", fontFamily: "monospace", fontSize: "13px" }}>
                  <div className="flex gap-2 mb-4">
                    {["#FF5F57","#FEBC2E","#28C840"].map(c => <div key={c} className="w-3 h-3 rounded-full" style={{ background: c }} />)}
                  </div>
                  <div style={{ color: "#888" }}>// Belouh Andrianina</div>
                  <div className="mt-1">
                    <span style={{ color: "#C792EA" }}>const</span>
                    <span style={{ color: "#82AAFF" }}> developer</span>
                    <span style={{ color: "#89DDFF" }}> = {`{`}</span>
                  </div>
                  {[
                    { k: "skills",   v: `["React", "Java", "ASP.NET"]` },
                    { k: "passion",  v: `"∞"` },
                    { k: "location", v: `"Madagascar"` },
                  ].map(({ k, v }) => (
                    <div key={k} className="ml-4">
                      <span style={{ color: "#F07178" }}>{k}</span>
                      <span style={{ color: "#89DDFF" }}>: </span>
                      <span style={{ color: "#FFCB6B" }}>{v}</span>
                      <span style={{ color: "#89DDFF" }}>,</span>
                    </div>
                  ))}
                  <div>
                    <span style={{ color: "#89DDFF" }}>{`}`}</span>
                    <motion.span style={{ color: "#89DDFF" }} animate={{ opacity: [1,0,1] }} transition={{ duration: 1, repeat: Infinity }}>|</motion.span>
                  </div>
                </div>

                {/* Animated stats */}
                <div className="p-6 grid grid-cols-3 gap-4">
                  {[{ val: "2", label: "Systèmes complets" }, { val: "+5", label: "Stacks maîtrisés" }, { val: "100%", label: "Engagement" }].map(s => (
                    <AnimatedStat key={s.label} val={s.val} label={s.label} color="hsl(266 15% 50%)" />
                  ))}
                </div>
              </div>
            </div>

            {/* Floating tags */}
            {[
              { label: "Angular",    x: -50, y: "40%", delay: 0   },
              { label: "TypeScript", x: -60, y: "68%", delay: 0.6 },
            ].map(tag => (
              <motion.div key={tag.label}
                className="absolute px-3 py-1.5 rounded-full text-xs font-medium"
                style={{ left: tag.x, top: tag.y, background: "hsl(40 30% 97%)", border: "1px solid hsl(266 15% 60% / 0.3)", boxShadow: "0 4px 20px hsl(266 15% 60% / 0.15)", color: "hsl(266 15% 50%)", whiteSpace: "nowrap" }}
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: tag.delay }}
              >
                ◆ {tag.label}
              </motion.div>
            ))}
          </GlowCard>
        </motion.div>

        {/* ── LEFT: text ── */}
        <div className="w-full md:w-1/2">

          {/* Badge with pulsing dot */}
          <motion.div
            className="inline-flex items-center gap-3 mb-8 px-4 py-2 rounded-full"
            initial={isMobile ? false : { y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <motion.span
              className="w-2 h-2 rounded-full"
              style={{ background: "hsl(142 60% 50%)" }}
              animate={{ boxShadow: ["0 0 0px hsl(142 60% 50%)", "0 0 10px hsl(142 60% 50%)", "0 0 0px hsl(142 60% 50%)"] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-sm text-muted-foreground tracking-widest uppercase">Développeur Freelance</span>
          </motion.div>

          {/* ── H1 ── */}
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.1] mb-8">

            {/* Line 1 — word-by-word */}
            <span className="block pb-1">
              <RevealText text="Je crée des" delay={0.2} />
            </span>

            {/* Line 2 — typing */}
            <motion.span
              className="block relative min-h-[1.15em]"
              initial={isMobile ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
            >
              {/* Shimmer highlight on pause */}
              <AnimatePresence>
                {phase === "pausing" && (
                  <motion.span
                    className="absolute pointer-events-none rounded-xl"
                    style={{ inset: "-4px -8px", background: `${word.color}12` }}
                    initial={{ opacity: 0, scaleX: 0.7 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                  />
                )}
              </AnimatePresence>

              {/* Typed word */}
              <span
                className="italic"
                style={{
                  color: word.color,
                  textShadow: `0 0 60px ${word.color}45`,
                  transition: "color 0.5s ease, text-shadow 0.5s ease",
                }}
              >
                {displayed}
              </span>

              {/* Cursor — particle spawn point */}
              <motion.span
                ref={cursorRef}
                className="inline-block w-[3px] rounded-full ml-[2px] align-middle"
                style={{
                  height: "0.82em",
                  marginBottom: "0.06em",
                  background: word.color,
                  transition: "background 0.5s ease",
                }}
                animate={{ opacity: phase === "pausing" ? [1, 0.2, 1] : [1, 0, 1] }}
                transition={{ duration: phase === "pausing" ? 1.0 : 0.6, repeat: Infinity, ease: "linear" }}
              />
            </motion.span>

            {/* Line 3 — word-by-word + gradient underline */}
            <span className="relative inline-block pb-1">
              <span className="block">
                <RevealText text="web modernes" delay={0.5} />
              </span>
              <motion.div
                className="absolute -bottom-2 left-0 h-[3px] rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${word.color}, hsl(266 15% 75%))`,
                  transition: "background 0.5s ease",
                }}
                initial={{ width: "0%", opacity: 0 }}
                animate={{ width: "100%", opacity: 1 }}
                transition={{ delay: 1.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              />
            </span>
          </h1>

          {/* Description */}
          <motion.p
            className="text-lg text-muted-foreground max-w-lg mb-12 leading-relaxed"
            initial={isMobile ? false : { y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            Développeur Web Full-Stack Junior, je transforme vos idées en applications
            web élégantes et performantes — avec soin et précision.
          </motion.p>

          {/* CTA — magnetic */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={isMobile ? false : { y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <MagneticBtn
              href="#projets"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-medium text-sm relative overflow-hidden group"
              style={{
                background: word.color,
                color: "white",
                boxShadow: `0 8px 32px rgba(${word.rgb},0.38), inset 0 1px 0 rgba(255,255,255,0.2)`,
                transition: "background 0.5s ease, box-shadow 0.5s ease",
              }}
            >
              {/* Shimmer sweep */}
              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.18) 50%, transparent 65%)" }} />
              Voir mes projets
              <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}>
                <ArrowRight className="h-4 w-4" />
              </motion.span>
            </MagneticBtn>

            <MagneticBtn
              href="#contact"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-medium text-sm"
              style={{
                background: "transparent",
                border: `1.5px solid ${word.color}55`,
                color: "hsl(30 10% 15%)",
                transition: "border-color 0.5s ease",
              }}
            >
              Me contacter
            </MagneticBtn>
          </motion.div>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        <a href="#apropos" className="flex flex-col items-center gap-2">
          <span className="text-xs tracking-widest uppercase text-muted-foreground">Scroll</span>
          <motion.div
            className="w-6 h-10 rounded-full flex items-start justify-center pt-2"
            style={{ border: "1.5px solid hsl(266 15% 60% / 0.3)" }}
          >
            <motion.div
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "hsl(266 15% 60%)" }}
              animate={{ y: [0, 14, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
};

export default HeroSection;