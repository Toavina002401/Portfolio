import { useState, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from "framer-motion";
import { SkillsDecorations } from "@/components/SceneDecorations";
import { SkillsBackground } from "@/components/SectionBackgrounds";

// ─── Same accent as HeroSection & AboutSection ────────────────────────────────
const ACCENT     = "hsl(266 15% 50%)";
const ACCENT_RGB = "139,109,168";

// ─── Data ─────────────────────────────────────────────────────────────────────
const TABS = [
  {
    id: "maitrise",
    label: "Maîtrisé",
    subtitle: "utilisés au quotidien",
    categories: [
      {
        title: "Front-end",
        icon: "◈",
        color: "hsl(266 15% 50%)",
        colorLight: "hsl(266 15% 60% / 0.08)",
        colorBorder: "hsl(266 15% 60% / 0.20)",
        skills: [
          { name: "HTML5 & CSS3",              level: 95 },
          { name: "JavaScript / TypeScript",   level: 90 },
          { name: "React.js",                  level: 88 },
          { name: "Tailwind CSS",              level: 92 },
          { name: "Bootstrap",                 level: 85 },
        ],
      },
      {
        title: "Back-end",
        icon: "⬡",
        color: "hsl(200 60% 44%)",
        colorLight: "hsl(200 60% 55% / 0.08)",
        colorBorder: "hsl(200 60% 55% / 0.20)",
        skills: [
          { name: "PHP / Symfony",             level: 85 },
          { name: "C# / ASP.NET Core",         level: 88 },
          { name: "Java / Spring Boot",        level: 82 },
          { name: "REST APIs",                 level: 90 },
          { name: "Authentication",            level: 80 },
        ],
      },
      {
        title: "Base de données",
        icon: "◉",
        color: "hsl(142 50% 38%)",
        colorLight: "hsl(142 50% 50% / 0.08)",
        colorBorder: "hsl(142 50% 50% / 0.20)",
        skills: [
          { name: "MySQL",                     level: 90 },
          { name: "PostgreSQL",                level: 85 },
          { name: "Oracle Database",           level: 80 },
        ],
      },
      {
        title: "Outils",
        icon: "⬟",
        color: "hsl(38 80% 44%)",
        colorLight: "hsl(38 80% 55% / 0.08)",
        colorBorder: "hsl(38 80% 55% / 0.20)",
        skills: [
          { name: "Git / GitHub",              level: 92 },
          { name: "Docker",                    level: 78 },
          { name: "VS Code",                   level: 95 },
          { name: "Postman",                   level: 88 },
          { name: "Figma",                     level: 75 },
          { name: "Linux",                     level: 80 },
        ],
      },
    ],
  },
  {
    id: "connu",
    label: "Connu",
    subtitle: "découverts & explorés",
    categories: [
      {
        title: "Front-end",
        icon: "◈",
        color: "hsl(266 15% 50%)",
        colorLight: "hsl(266 15% 60% / 0.08)",
        colorBorder: "hsl(266 15% 60% / 0.20)",
        skills: [
          { name: "Angular",                   level: 65 },
          { name: "Vue.js",                    level: 60 },
          { name: "Responsive Design",         level: 75 },
        ],
      },
      {
        title: "Back-end",
        icon: "⬡",
        color: "hsl(200 60% 44%)",
        colorLight: "hsl(200 60% 55% / 0.08)",
        colorBorder: "hsl(200 60% 55% / 0.20)",
        skills: [
          { name: "PHP / Laravel",             level: 65 },
          { name: "Python",                    level: 60 },
          { name: "Node.js",                   level: 62 },
        ],
      },
      {
        title: "Base de données",
        icon: "◉",
        color: "hsl(142 50% 38%)",
        colorLight: "hsl(142 50% 50% / 0.08)",
        colorBorder: "hsl(142 50% 50% / 0.20)",
        skills: [
          { name: "MongoDB",                   level: 60 },
          { name: "SQL Server",                level: 65 },
        ],
      },
      {
        title: "Outils",
        icon: "⬟",
        color: "hsl(38 80% 44%)",
        colorLight: "hsl(38 80% 55% / 0.08)",
        colorBorder: "hsl(38 80% 55% / 0.20)",
        skills: [
          { name: "Adobe XD",                  level: 58 },
          { name: "Photoshop",                 level: 55 },
        ],
      },
    ],
  },
];

// ─── Skill progress bar ───────────────────────────────────────────────────────
const SkillBar = ({
  name, level, color, delay,
}: { name: string; level: number; color: string; delay: number }) => (
  <motion.li
    className="group/skill"
    initial={{ opacity: 0, x: -10 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
  >
    <div className="flex justify-between items-center mb-1.5">
      <div className="flex items-center gap-2 text-sm text-muted-foreground group-hover/skill:text-foreground transition-colors duration-300">
        <span
          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
          style={{ background: color }}
        />
        {name}
      </div>
      <span className="text-xs font-mono opacity-0 group-hover/skill:opacity-100 transition-opacity" style={{ color }}>
        {level}%
      </span>
    </div>
    {/* Track */}
    <div className="h-[3px] rounded-full overflow-hidden" style={{ background: `${color}20` }}>
      <motion.div
        className="h-full rounded-full"
        style={{ background: `linear-gradient(90deg, ${color}99, ${color})` }}
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ delay: delay + 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  </motion.li>
);

// ─── 3D tilt card ─────────────────────────────────────────────────────────────
const TiltCard = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-60, 60], [6, -6]);
  const rotateY = useTransform(x, [-60, 60], [-6, 6]);
  const springRX = useSpring(rotateX, { stiffness: 130, damping: 20 });
  const springRY = useSpring(rotateY, { stiffness: 130, damping: 20 });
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

// ─── Category card ────────────────────────────────────────────────────────────
const CategoryCard = ({
  category,
  catIndex,
  tabId,
}: {
  category: (typeof TABS)[0]["categories"][0];
  catIndex: number;
  tabId: string;
}) => (
  <TiltCard>
    <motion.div
      className="relative rounded-2xl overflow-hidden h-full group"
      style={{
        background: "hsl(40 30% 97%)",
        border: `1px solid ${category.colorBorder}`,
        boxShadow: "0 4px 20px hsl(0 0% 0% / 0.04)",
      }}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: catIndex * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ boxShadow: `0 8px 40px rgba(${ACCENT_RGB}, 0.10)` }}
    >
      {/* Top accent bar */}
      <motion.div
        className="h-[2px] w-full"
        style={{ background: `linear-gradient(90deg, transparent, ${category.color}, transparent)` }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 + catIndex * 0.1, duration: 0.6 }}
      />

      <div className="p-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0"
            style={{
              background: category.colorLight,
              border: `1px solid ${category.colorBorder}`,
              color: category.color,
            }}
          >
            {category.icon}
          </div>
          <div>
            <span
              className="text-[10px] font-mono font-medium block"
              style={{ color: category.color }}
            >
              0{catIndex + 1}
            </span>
            <h3 className="font-display text-lg font-medium leading-tight">{category.title}</h3>
          </div>
        </div>

        {/* Skills with progress bars */}
        <ul className="space-y-3.5">
          {category.skills.map((skill, si) => (
            <SkillBar
              key={`${tabId}-${skill.name}`}
              name={skill.name}
              level={skill.level}
              color={category.color}
              delay={catIndex * 0.08 + si * 0.06}
            />
          ))}
        </ul>
      </div>

      {/* Hover corner glow */}
      <div
        className="absolute bottom-0 right-0 w-24 h-24 rounded-tl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 80% 80%, ${category.colorLight}, transparent 70%)`,
        }}
      />

      {/* Index watermark */}
      <div
        className="absolute top-4 right-5 text-3xl font-display font-light opacity-[0.04] pointer-events-none select-none"
        style={{ color: category.color }}
      >
        0{catIndex + 1}
      </div>
    </motion.div>
  </TiltCard>
);

// ─── Main ─────────────────────────────────────────────────────────────────────
const SkillsSection = () => {
  const [activeTab, setActiveTab] = useState<"maitrise" | "connu">("maitrise");
  const tab = TABS.find(t => t.id === activeTab)!;

  return (
    <section
      id="competences"
      className="py-32 relative overflow-hidden"
      style={{ background: "hsl(40 30% 97%)" }}
    >
    <SkillsBackground/>
    <SkillsDecorations />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">

          {/* ── Section header ── */}
          <motion.div
            className="flex items-center gap-4 mb-16"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm text-muted-foreground tracking-widest uppercase font-mono">02</span>
            <span className="w-12 h-[1px] bg-border" />
            <span className="text-sm text-muted-foreground tracking-widest uppercase">Compétences</span>
          </motion.div>

          {/* ── Title + tab toggle ── */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="font-display text-4xl md:text-5xl font-medium leading-tight max-w-2xl">
                Outils & technologies{" "}
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeTab}
                    className="italic"
                    style={{ color: ACCENT, textShadow: `0 0 40px ${ACCENT}40` }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {tab.subtitle}
                  </motion.span>
                </AnimatePresence>
              </h2>
            </motion.div>

            {/* Tab toggle — same pill style as HeroSection/AboutSection */}
            <motion.div
              className="flex items-center rounded-full p-1 flex-shrink-0"
              style={{
                background: "hsl(40 20% 90%)",
                border: "1px solid hsl(35 20% 85%)",
              }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              {TABS.map(t => (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id as any)}
                  className="relative px-5 py-2.5 rounded-full text-sm font-medium transition-colors z-10 focus:outline-none"
                  style={{ color: activeTab === t.id ? "white" : "hsl(30 10% 45%)" }}
                >
                  {activeTab === t.id && (
                    <motion.div
                      layoutId="skill-pill"
                      className="absolute inset-0 rounded-full"
                      style={{ background: ACCENT }}
                      transition={{ type: "spring", stiffness: 300, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10">{t.label}</span>
                </button>
              ))}
            </motion.div>
          </div>

          {/* ── Cards grid ── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-5"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.28 }}
            >
              {tab.categories.map((cat, i) => (
                <CategoryCard key={`${activeTab}-${cat.title}`} category={cat} catIndex={i} tabId={activeTab} />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* ── Bottom strip — total skills count ── */}
          <motion.div
            className="mt-14 flex flex-wrap items-center justify-between gap-6 pt-8"
            style={{ borderTop: "1px solid hsl(35 20% 88%)" }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex flex-wrap gap-3">
              {[
                { label: "Front-end",      color: "hsl(266 15% 50%)" },
                { label: "Back-end",       color: "hsl(200 60% 44%)" },
                { label: "Base de données",color: "hsl(142 50% 38%)" },
                { label: "Outils",         color: "hsl(38 80% 44%)"  },
              ].map(({ label, color }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs"
                  style={{
                    background: `${color}10`,
                    border: `1px solid ${color}25`,
                    color: "hsl(30 10% 40%)",
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
                  {label}
                </span>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              <span className="text-foreground font-medium">
                {tab.categories.reduce((acc, c) => acc + c.skills.length, 0)} technologies
              </span>{" "}
              {activeTab === "maitrise" ? "maîtrisées" : "explorées"}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;