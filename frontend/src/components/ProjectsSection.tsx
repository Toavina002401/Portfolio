import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { ProjectsDecorations } from "@/components/SceneDecorations";
import { ProjectsBackground } from "@/components/SectionBackgrounds";

// ─── Same accent as all sections ─────────────────────────────────────────────
const ACCENT     = "hsl(266 15% 50%)";
const ACCENT_RGB = "139,109,168";

// ─── Project color palette — reuses HeroSection word colors ──────────────────
const projects = [
  {
    number: "01",
    title: "GasMall — Marketplace E-Commerce Madagascar",
    description:
      "Développement d'une marketplace e-commerce connectant des boutiques locales malgaches avec des acheteurs, offrant un espace de vente complet aux commerçants et une expérience d'achat unifiée aux consommateurs, avec un back-office d'administration complet.",
    image: "/gasmall.png",
    technologies: ["Angular 18", "Node.js", "Express.js", "MongoDB", "Cloudinary", "TypeScript", "JWT"],
    year: "2026",
    github: "https://github.com/Toavina002401/m1p13mean-Toavina-Antema.git",
    demo: "https://m1p13mean-toavina-antema-angular.onrender.com/",
    color:      "hsl(200 60% 44%)",
    colorLight: "hsl(200 60% 55% / 0.08)",
    colorBorder:"hsl(200 60% 55% / 0.22)",
    rgb:        "45,140,170",
  },
  {
    number: "02",
    title: "Gestion d'un compte épargne individuelle",
    description:
      "Application développée à la Caisse d'Épargne de Madagascar (CEM) pour la gestion des comptes d'épargne, des opérations et des paramètres, avec prise en charge du mode hors connexion.",
    image: "/cem.png",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Oracle DB", "ASP.NET Core", "REST APIs"],
    year: "2025",
    github: "https://github.com/Toavina002401/Projet-CEM/tree/dev",
    demo: null,
    privateNotice: "Projet interne — non accessible publiquement à la demande de l’entreprise.",
    color:      "hsl(266 15% 50%)",
    colorLight: "hsl(266 15% 60% / 0.08)",
    colorBorder:"hsl(266 15% 60% / 0.22)",
    rgb:        "139,109,168",
  },
];

type Project = typeof projects[0];

// ─── Image card with 3D tilt + reveal overlay ─────────────────────────────────
const ProjectImage = ({
  project,
  isEven,
}: {
  project: Project;
  isEven: boolean;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-80, 80], [6, -6]);
  const rotateY = useTransform(x, [-80, 80], [-6, 6]);
  const springRX = useSpring(rotateX, { stiffness: 130, damping: 22 });
  const springRY = useSpring(rotateY, { stiffness: 130, damping: 22 });
  const glowX = useTransform(x, [-80, 80], [0, 100]);
  const glowY = useTransform(y, [-80, 80], [0, 100]);
  const specular = useTransform(
    [glowX, glowY],
    ([gx, gy]: number[]) =>
      `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.10) 0%, transparent 55%)`
  );

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set(e.clientX - r.left - r.width / 2);
    y.set(e.clientY - r.top - r.height / 2);
  };
  const onLeave = () => { x.set(0); y.set(0); setHovered(false); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onMouseEnter={() => setHovered(true)}
      style={{
        rotateX: springRX,
        rotateY: springRY,
        transformStyle: "preserve-3d",
        perspective: 900,
        order: isEven ? 2 : 0,
      }}
      className="relative overflow-hidden"
    >
      {/* Glow behind */}
      <motion.div
        className="absolute -inset-3 rounded-3xl pointer-events-none"
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        style={{
          background: `radial-gradient(ellipse at 50% 50%, rgba(${project.rgb},0.18), transparent 70%)`,
          filter: "blur(12px)",
        }}
      />

      {/* Image wrapper */}
      <div
        className="relative rounded-2xl overflow-hidden"
        style={{
          boxShadow: `0 20px 60px rgba(0,0,0,0.08), 0 4px 20px rgba(0,0,0,0.04)`,
        }}
      >
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          className="w-full aspect-[4/3] object-cover"
          style={{ transition: "transform 0.7s cubic-bezier(0.16,1,0.3,1)", transform: hovered ? "scale(1.06)" : "scale(1)" }}
        />

        {/* Color overlay on hover */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          style={{ background: `linear-gradient(135deg, rgba(${project.rgb},0.18), transparent 60%)` }}
        />

        {/* Specular */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ background: specular }}
        />

        {/* Year badge */}
        <div
          className="absolute top-5 left-5 px-4 py-1.5 rounded-full text-sm font-medium"
          style={{
            background: "hsl(40 30% 97% / 0.92)",
            backdropFilter: "blur(12px)",
            boxShadow: "0 2px 12px rgba(0,0,0,0.10)",
          }}
        >
          {project.year}
        </div>

        {/* GitHub icon — appears on hover */}
        <motion.a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center"
          style={{
            background: "hsl(40 30% 97% / 0.92)",
            backdropFilter: "blur(12px)",
            boxShadow: "0 2px 12px rgba(0,0,0,0.10)",
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.8 }}
          transition={{ duration: 0.25 }}
          whileHover={{ scale: 1.1 }}
          onClick={e => e.stopPropagation()}
        >
          <Github className="h-4 w-4" />
        </motion.a>

        {/* Bottom number watermark */}
        <div
          className="absolute bottom-4 right-5 font-display text-7xl font-light pointer-events-none select-none"
          style={{ color: "rgba(255,255,255,0.08)", lineHeight: 1 }}
        >
          {project.number}
        </div>
      </div>
    </motion.div>
  );
};

// ─── Single project row ───────────────────────────────────────────────────────
const ProjectRow = ({ project, index }: { project: Project; index: number }) => {
  const isEven = index % 2 === 1;

  return (
    <motion.div
      className="grid lg:grid-cols-2 gap-14 items-center overflow-hidden"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Image */}
      <ProjectImage project={project} isEven={isEven} />

      {/* Content */}
      <div className={isEven ? "lg:order-1" : ""}>
        {/* Large faded number */}
        <motion.span
          className="font-display font-light block mb-3 leading-none select-none"
          style={{ fontSize: "clamp(4rem, 8vw, 6rem)", color: `rgba(${project.rgb},0.15)` }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
        >
          {project.number}
        </motion.span>

        {/* Title */}
        <motion.h3
          className="font-display text-2xl md:text-3xl font-medium mb-4 leading-snug"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {project.title}
        </motion.h3>

        {/* Description */}
        <motion.p
          className="text-muted-foreground leading-relaxed mb-6 text-sm"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.28 }}
        >
          {project.description}
        </motion.p>

        {/* Tech tags */}
        <motion.div
          className="flex flex-wrap gap-2 mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35 }}
        >
          {project.technologies.map((tech, ti) => (
            <motion.span
              key={tech}
              className="px-3 py-1.5 rounded-full text-xs font-medium"
              style={{
                background: project.colorLight,
                border: `1px solid ${project.colorBorder}`,
                color: project.color,
              }}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.38 + ti * 0.04 }}
              whileHover={{ scale: 1.06, y: -2 }}
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>

        {/* Links */}
        <motion.div
          className="flex items-center gap-4 pb-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.42 }}
        >
          {/* Demo link */}
          {project.demo ? (
            <motion.a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium"
              style={{ color: project.color }}
              whileHover={{ x: 2 }}
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Voir le projet
            </motion.a>
          ) : (
            <div className="flex flex-col">
              <span
                className="inline-flex items-center gap-2 text-sm text-muted-foreground/50 cursor-not-allowed select-none"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Voir le projet
              </span>

              {project.privateNotice && (
                <span className="text-[10px] text-muted-foreground mt-1 italic">
                  {project.privateNotice}
                </span>
              )}
            </div>
          )}

          {/* Divider */}
          <span className="w-px h-4 bg-border" />

          {/* GitHub */}
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-full"
            style={{
              background: project.colorLight,
              border: `1px solid ${project.colorBorder}`,
              color: project.color,
            }}
            whileHover={{
              scale: 1.04,
              boxShadow: `0 4px 20px rgba(${project.rgb},0.22)`,
            }}
            whileTap={{ scale: 0.97 }}
          >
            <Github className="h-3.5 w-3.5" />
            Code source
          </motion.a>
        </motion.div>
      </div>
    </motion.div>
  );
};

// ─── Main ─────────────────────────────────────────────────────────────────────
const ProjectsSection = () => {
  return (
    <section
      id="projets"
      className="py-32 relative overflow-hidden"
      style={{ background: "hsl(40 30% 97%)" }}
    >
      <ProjectsBackground/>
      <ProjectsDecorations />
  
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
            <span className="text-sm text-muted-foreground tracking-widest uppercase font-mono">03</span>
            <span className="w-12 h-[1px] bg-border" />
            <span className="text-sm text-muted-foreground tracking-widest uppercase">Projets</span>
          </motion.div>

          {/* ── Title + GitHub CTA ── */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-24">
            <motion.h2
              className="font-display text-4xl md:text-5xl font-medium leading-tight max-w-xl"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              Quelques{" "}
              <span
                className="italic"
                style={{ color: ACCENT, textShadow: `0 0 40px ${ACCENT}40` }}
              >
                réalisations récentes
              </span>
            </motion.h2>

            {/* GitHub button — same magnetic style as Hero CTAs */}
            <motion.a
              href="https://github.com/Toavina002401?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full text-sm font-medium flex-shrink-0 group"
              style={{
                background: "transparent",
                border: `1.5px solid ${ACCENT}40`,
                color: "hsl(30 10% 20%)",
              }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              whileHover={{
                borderColor: ACCENT,
                background: `rgba(${ACCENT_RGB},0.06)`,
                scale: 1.03,
              }}
              whileTap={{ scale: 0.97 }}
            >
              <Github className="h-4 w-4" />
              Voir tout sur GitHub
              <motion.span
                animate={{ x: [0, 3, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
              </motion.span>
            </motion.a>
          </div>

          {/* ── Project rows ── */}
          <div className="space-y-32">
            {projects.map((project, i) => (
              <ProjectRow key={project.title} project={project} index={i} />
            ))}
          </div>

          {/* ── Bottom strip ── */}
          <motion.div
            className="mt-24 pt-8 flex flex-wrap items-center justify-between gap-4"
            style={{ borderTop: "1px solid hsl(35 20% 88%)" }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-sm text-muted-foreground">
              <span className="text-foreground font-medium">{projects.length} projets</span> présentés ici —
              d'autres disponibles sur GitHub
            </p>
            <div className="flex gap-2">
              {projects.map(p => (
                <motion.div
                  key={p.number}
                  className="w-2 h-2 rounded-full"
                  style={{ background: p.color }}
                  whileHover={{ scale: 1.6 }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;