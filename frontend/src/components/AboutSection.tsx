import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import { useEffect, useState } from "react";
import { AboutDecorations } from "@/components/SceneDecorations";
import { AboutBackground } from "@/components/SectionBackgrounds";

// ─── Same word colors as HeroSection for continuity ───────────────────────────
const ACCENT     = "hsl(266 15% 50%)";
const ACCENT_GLOW = "hsla(266,40%,65%,0.18)";

// ─── Stat data ────────────────────────────────────────────────────────────────
const stats = [
  {
    number: "+4",
    label: "Années de formation en développement web",
    detail: "Licence en informatique, spécialisation développement",
    icon: "◈",
  },
  {
    number: "+20",
    label: "Projets réalisés",
    detail: "Personnels, scolaires et en entreprise",
    icon: "⬡",
  },
  {
    number: "100%",
    label: "Motivation & engagement",
    detail: "Livraison soignée, communication transparente",
    icon: "◉",
  },
];

// ─── Traits / highlights ──────────────────────────────────────────────────────
const traits = [
  { label: "Approche méthodique",      icon: "◆" },
  { label: "Communication claire",     icon: "◆" },
  { label: "Full-Stack",               icon: "◆" },
  { label: "Freelance disponible",     icon: "◆" },
];

// ─── 3D tilt card (same as HeroSection's GlowCard) ───────────────────────────
const TiltCard = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-60, 60], [6, -6]);
  const rotateY = useTransform(x, [-60, 60], [-6, 6]);
  const springRX = useSpring(rotateX, { stiffness: 120, damping: 20 });
  const springRY = useSpring(rotateY, { stiffness: 120, damping: 20 });
  const glowX = useTransform(x, [-60, 60], [0, 100]);
  const glowY = useTransform(y, [-60, 60], [0, 100]);
  const specular = useTransform(
    [glowX, glowY],
    ([gx, gy]: number[]) =>
      `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.07) 0%, transparent 55%)`
  );

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set(e.clientX - r.left - r.width / 2);
    y.set(e.clientY - r.top - r.height / 2);
  };
  const onLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: springRX, rotateY: springRY, transformStyle: "preserve-3d", perspective: 900 }}
      className={className}
    >
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none z-10"
        style={{ background: specular }}
      />
      {children}
    </motion.div>
  );
};



function useAnimatedCounter(target: number, duration = 1500) {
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

// ─── Stat card ────────────────────────────────────────────────────────────────
const StatCard = ({
  stat,
  index,
}: {
  stat: (typeof stats)[0];
  index: number;
}) => {
  const num = parseInt(stat.number.replace(/\D/g, "")) || 0;
  const prefix = stat.number.startsWith("+") ? "+" : "";
  const suffix = stat.number.endsWith("%") ? "%" : "";
  const { value, start } = useAnimatedCounter(num, 1400);

  return (
    <TiltCard>
      <motion.div
        className="relative rounded-2xl overflow-hidden group cursor-default"
        style={{
          background: "hsl(40 30% 97%)",
          border: "1px solid hsl(266 15% 60% / 0.15)",
          boxShadow: "0 4px 24px hsl(266 15% 40% / 0.06)",
        }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.12, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        onViewportEnter={start}
        whileHover={{ boxShadow: "0 8px 40px hsl(266 15% 40% / 0.12)" }}
      >
        {/* Top accent bar */}
        <motion.div
          className="h-[2px] w-full"
          style={{
            background: `linear-gradient(90deg, transparent, ${ACCENT}, transparent)`,
          }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 + index * 0.12, duration: 0.7 }}
        />

        <div className="p-7">
          {/* Icon */}
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center text-base mb-5"
            style={{
              background: "hsl(266 15% 60% / 0.08)",
              border: "1px solid hsl(266 15% 60% / 0.18)",
              color: ACCENT,
            }}
          >
            {stat.icon}
          </div>

          {/* Animated number */}
          <div
            className="font-display text-5xl md:text-6xl font-medium mb-2 leading-none"
            style={{ color: ACCENT }}
          >
            {prefix}{value}{suffix}
          </div>

          {/* Label */}
          <div className="text-foreground font-medium text-sm mb-1">{stat.label}</div>
          <div className="text-muted-foreground text-xs">{stat.detail}</div>

          {/* Hover glow corner */}
          <div
            className="absolute bottom-0 right-0 w-20 h-20 rounded-tl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              background: `radial-gradient(circle at 80% 80%, ${ACCENT_GLOW}, transparent 70%)`,
            }}
          />
        </div>
      </motion.div>
    </TiltCard>
  );
};

// ─── Main component ───────────────────────────────────────────────────────────
const AboutSection = () => {
  return (
    <section
      id="apropos"
      className="py-32 relative overflow-hidden"
      style={{ background: "hsl(40 30% 97%)" }}
    > 
      <AboutBackground />
      <AboutDecorations />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">

          {/* ── Section header — same style as hero badge ── */}
          <motion.div
            className="flex items-center gap-4 mb-20"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm text-muted-foreground tracking-widest uppercase font-mono">01</span>
            <span className="w-12 h-[1px] bg-border" />
            <span className="text-sm text-muted-foreground tracking-widest uppercase">À propos</span>
          </motion.div>

          {/* ── Top: headline + traits ── */}
          <div className="mb-20">
            <motion.h2
              className="font-display text-4xl md:text-5xl lg:text-6xl font-medium leading-tight mb-10 max-w-3xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              Passionné par le code,{" "}
              <span
                className="italic"
                style={{
                  color: ACCENT,
                  textShadow: `0 0 50px ${ACCENT}40`,
                }}
              >
                dévoué
              </span>{" "}
              à vos projets
            </motion.h2>

            {/* Trait pills */}
            <motion.div
              className="flex flex-wrap gap-3"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              {traits.map((t, i) => (
                <motion.span
                  key={t.label}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm"
                  style={{
                    background: "hsl(266 15% 60% / 0.07)",
                    border: "1px solid hsl(266 15% 60% / 0.18)",
                    color: "hsl(30 10% 25%)",
                  }}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.25 + i * 0.08 }}
                  whileHover={{ scale: 1.05, borderColor: ACCENT }}
                >
                  <span style={{ color: ACCENT, fontSize: "10px" }}>{t.icon}</span>
                  {t.label}
                </motion.span>
              ))}
            </motion.div>
          </div>

          {/* ── Main grid: text left + stats right ── */}
          <div className="grid lg:grid-cols-2 gap-16 items-start">

            {/* ── Left: paragraphs ── */}
            <div>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                {[
                  <>
                    Titulaire d'une{" "}
                    <strong className="text-foreground font-medium">licence en informatique</strong>{" "}
                    avec spécialisation en développement, je me suis naturellement orienté vers le
                    freelance pour accompagner les entreprises dans leur transformation digitale.
                  </>,
                  <>
                    Mon expertise couvre l'ensemble du développement web : des interfaces utilisateur
                    réactives aux architectures backend robustes, en passant par les APIs et la
                    gestion de bases de données.
                  </>,
                  <>
                    Ce qui me caractérise ? Une{" "}
                    <strong className="text-foreground font-medium">approche méthodique</strong>,
                    une communication transparente, et un engagement total pour livrer des solutions
                    qui dépassent vos attentes.
                  </>,
                ].map((para, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {para}
                  </motion.p>
                ))}
              </div>

              {/* CTA — same magnetic feel as hero buttons */}
              <motion.a
                href="#contact"
                className="inline-flex items-center gap-2 mt-10 font-medium text-sm group"
                style={{ color: ACCENT }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.35 }}
                whileHover={{ gap: "12px" }}
              >
                Travaillons ensemble
                <motion.span
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{
                    background: "hsl(266 15% 60% / 0.1)",
                    border: "1px solid hsl(266 15% 60% / 0.2)",
                  }}
                  whileHover={{ rotate: 45, background: ACCENT, color: "white" }}
                  transition={{ duration: 0.2 }}
                >
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </motion.span>
              </motion.a>

              {/* ── Mini timeline ── */}
              <div className="mt-16 space-y-6">
                <motion.p
                  className="text-xs tracking-widest uppercase text-muted-foreground"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                >
                  Parcours
                </motion.p>
                {[
                  { year: "2026", event: "Développeur freelance — Madagascar" },
                  { year: "2025", event: "Stage CEM — ASP.NET Core & Oracle DB" },
                  { year: "2022", event: "Début de la licence informatique" },
                ].map((item, i) => (
                  <motion.div
                    key={item.year}
                    className="flex gap-5 items-start"
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + i * 0.1, duration: 0.55 }}
                  >
                    {/* Timeline dot + line */}
                    <div className="flex flex-col items-center gap-1 mt-1 flex-shrink-0">
                      <motion.div
                        className="w-2 h-2 rounded-full"
                        style={{ background: ACCENT }}
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + i * 0.1 }}
                      />
                      {i < 2 && (
                        <motion.div
                          className="w-px"
                          style={{ background: "hsl(266 15% 60% / 0.2)", height: "32px" }}
                          initial={{ scaleY: 0 }}
                          whileInView={{ scaleY: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
                        />
                      )}
                    </div>
                    <div>
                      <span
                        className="text-xs font-mono font-medium"
                        style={{ color: ACCENT }}
                      >
                        {item.year}
                      </span>
                      <p className="text-sm text-muted-foreground mt-0.5">{item.event}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* ── Right: 3D stat cards ── */}
            <div className="space-y-5 lg:pt-2">
              {stats.map((stat, i) => (
                <StatCard key={stat.label} stat={stat} index={i} />
              ))}

              {/* Bottom decorative card — tech stack preview */}
              <motion.div
                className="relative rounded-2xl overflow-hidden p-6"
                style={{
                  background: "hsl(230 20% 15%)",
                  border: "1px solid hsl(266 15% 60% / 0.15)",
                }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.65 }}
              >
                {/* Window dots */}
                <div className="flex gap-1.5 mb-4">
                  {["#FF5F57","#FEBC2E","#28C840"].map(c => (
                    <div key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />
                  ))}
                </div>
                <div
                  style={{ fontFamily: "monospace", fontSize: "12px", lineHeight: 1.7 }}
                >
                  <div style={{ color: "#888" }}>// Stack principal</div>
                  <div>
                    <span style={{ color: "#C792EA" }}>const</span>
                    <span style={{ color: "#82AAFF" }}> stack</span>
                    <span style={{ color: "#89DDFF" }}> = [</span>
                  </div>
                  {["React + TypeScript", "ASP.NET Core", "Spring Boot", "Symfony"].map((s, i) => (
                    <motion.div
                      key={s}
                      className="ml-4"
                      style={{ color: "#FFCB6B" }}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + i * 0.08 }}
                    >
                      "{s}",
                    </motion.div>
                  ))}
                  <div style={{ color: "#89DDFF" }}>]</div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;