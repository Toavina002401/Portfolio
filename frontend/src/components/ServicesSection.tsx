import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import { ServicesDecorations } from "@/components/SceneDecorations";
import { ServicesBackground } from "@/components/SectionBackgrounds";

// ─── Same accent as all other sections ───────────────────────────────────────
const ACCENT     = "hsl(266 15% 50%)";
const ACCENT_RGB = "139,109,168";

// ─── Services data ────────────────────────────────────────────────────────────
const services = [
  {
    number: "01",
    title: "Applications Web Sur Mesure",
    description:
      "Développement d'applications web complexes et évolutives, parfaitement adaptées à vos processus métier.",
    icon: "⬡",
    color: "hsl(266 15% 50%)",
    colorRgb: "139,109,168",
    colorLight: "hsl(266 15% 60% / 0.08)",
    colorBorder: "hsl(266 15% 60% / 0.22)",
    tags: ["React", "ASP.NET", "Spring Boot"],
  },
  {
    number: "02",
    title: "Sites Web Professionnels",
    description:
      "Création de sites vitrines élégants et performants pour valoriser votre image de marque.",
    icon: "◈",
    color: "hsl(200 60% 44%)",
    colorRgb: "45,140,170",
    colorLight: "hsl(200 60% 55% / 0.08)",
    colorBorder: "hsl(200 60% 55% / 0.22)",
    tags: ["Design", "SEO", "Performance"],
  },
  {
    number: "03",
    title: "Développement d'API",
    description:
      "Conception d'APIs RESTful robustes et sécurisées pour connecter vos systèmes.",
    icon: "◉",
    color: "hsl(142 50% 38%)",
    colorRgb: "49,153,90",
    colorLight: "hsl(142 50% 50% / 0.08)",
    colorBorder: "hsl(142 50% 50% / 0.22)",
    tags: ["REST", "Auth", "Swagger"],
  },
  {
    number: "04",
    title: "Maintenance & Évolution",
    description:
      "Accompagnement continu pour faire évoluer et optimiser vos applications existantes.",
    icon: "⬟",
    color: "hsl(38 80% 44%)",
    colorRgb: "200,140,20",
    colorLight: "hsl(38 80% 55% / 0.08)",
    colorBorder: "hsl(38 80% 55% / 0.22)",
    tags: ["Support", "Optimisation", "Refacto"],
  },
];

// ─── 3D tilt service card ─────────────────────────────────────────────────────
const ServiceCard = ({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) => {
  const ref = useRef<HTMLAnchorElement>(null);
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-70, 70], [6, -6]);
  const rotateY = useTransform(x, [-70, 70], [-6, 6]);
  const springRX = useSpring(rotateX, { stiffness: 130, damping: 20 });
  const springRY = useSpring(rotateY, { stiffness: 130, damping: 20 });

  // Spotlight position
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const spotXs = useSpring(spotX, { stiffness: 130, damping: 20 });
  const spotYs = useSpring(spotY, { stiffness: 130, damping: 20 });
  const spotlight = useTransform(
    [spotXs, spotYs],
    ([sx, sy]: number[]) =>
      `radial-gradient(circle at ${sx}% ${sy}%, rgba(${service.colorRgb},0.10) 0%, transparent 55%)`
  );
  const specular = useTransform(
    [spotXs, spotYs],
    ([sx, sy]: number[]) =>
      `radial-gradient(circle at ${sx}% ${sy}%, rgba(255,255,255,0.07) 0%, transparent 50%)`
  );

  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const cx = r.width / 2;
    const cy = r.height / 2;
    x.set(e.clientX - r.left - cx);
    y.set(e.clientY - r.top - cy);
    spotX.set(((e.clientX - r.left) / r.width) * 100);
    spotY.set(((e.clientY - r.top) / r.height) * 100);
  };
  const onLeave = () => {
    x.set(0); y.set(0);
    spotX.set(50); spotY.set(50);
    setHovered(false);
  };

  return (
    <motion.a
      ref={ref}
      href="#contact"
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={onLeave}
      style={{
        rotateX: springRX,
        rotateY: springRY,
        transformStyle: "preserve-3d",
        perspective: 900,
      }}
      className="relative block rounded-2xl overflow-hidden group focus:outline-none"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      whileTap={{ scale: 0.99 }}
    >
      {/* Card base */}
      <div
        className="relative rounded-2xl overflow-hidden h-full"
        style={{
          background: "hsl(40 30% 97%)",
          border: `1px solid ${hovered ? service.colorBorder : "hsl(35 20% 88%)"}`,
          boxShadow: hovered
            ? `0 12px 40px rgba(${service.colorRgb},0.14), 0 2px 8px hsl(0 0% 0% / 0.04)`
            : "0 4px 20px hsl(0 0% 0% / 0.04)",
          transition: "border-color 0.35s ease, box-shadow 0.35s ease",
        }}
      >
        {/* Top accent bar — animates in on view */}
        <motion.div
          className="h-[2px] w-full"
          style={{
            background: `linear-gradient(90deg, transparent, ${service.color}, transparent)`,
          }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 + index * 0.1, duration: 0.7 }}
        />

        {/* Spotlight follow */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ background: spotlight }}
        />
        {/* Specular */}
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none z-10"
          style={{ background: specular }}
        />

        <div className="relative p-8 z-20">
          {/* Top row: number + icon + arrow */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-3">
              {/* Animated icon badge */}
              <motion.div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-base flex-shrink-0"
                style={{
                  background: service.colorLight,
                  border: `1px solid ${service.colorBorder}`,
                  color: service.color,
                }}
                animate={hovered ? { scale: 1.1, rotate: 10 } : { scale: 1, rotate: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                {service.icon}
              </motion.div>
              <span
                className="text-xs font-mono font-medium"
                style={{ color: service.color }}
              >
                {service.number}
              </span>
            </div>

            {/* Arrow circle */}
            <motion.div
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{
                background: service.colorLight,
                border: `1px solid ${service.colorBorder}`,
                color: service.color,
              }}
              animate={hovered ? { rotate: 45, scale: 1.1 } : { rotate: 0, scale: 1 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <ArrowUpRight className="h-4 w-4" />
            </motion.div>
          </div>

          {/* Title */}
          <motion.h3
            className="font-display text-xl md:text-2xl font-medium mb-3 leading-tight"
            animate={{ color: hovered ? service.color : "hsl(30 10% 15%)" }}
            transition={{ duration: 0.3 }}
          >
            {service.title}
          </motion.h3>

          {/* Description */}
          <p className="text-muted-foreground leading-relaxed text-sm mb-6">
            {service.description}
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2">
            {service.tags.map((tag, ti) => (
              <motion.span
                key={tag}
                className="px-2.5 py-1 rounded-full text-xs"
                style={{
                  background: service.colorLight,
                  border: `1px solid ${service.colorBorder}`,
                  color: service.color,
                }}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.08 + ti * 0.06 }}
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Bottom-right large watermark number */}
        <div
          className="absolute bottom-4 right-6 font-display text-7xl font-light pointer-events-none select-none"
          style={{ color: `rgba(${service.colorRgb},0.04)` }}
        >
          {service.number}
        </div>
      </div>
    </motion.a>
  );
};

// ─── Main ─────────────────────────────────────────────────────────────────────
const ServicesSection = () => {
  return (
    <section
      id="services"
      className="py-32 relative overflow-hidden"
      style={{ background: "hsl(40 30% 97%)" }}
    >
      <ServicesBackground/>
      <ServicesDecorations />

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
            <span className="text-sm text-muted-foreground tracking-widest uppercase font-mono">04</span>
            <span className="w-12 h-[1px] bg-border" />
            <span className="text-sm text-muted-foreground tracking-widest uppercase">Services</span>
          </motion.div>

          {/* ── Title ── */}
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-medium leading-tight max-w-2xl">
              Ce que je peux{" "}
              <span
                className="italic"
                style={{ color: ACCENT, textShadow: `0 0 40px ${ACCENT}40` }}
              >
                faire
              </span>{" "}
              pour vous
            </h2>
            <motion.p
              className="text-muted-foreground mt-4 max-w-xl leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Du concept à la mise en production — je couvre l'ensemble du cycle de développement
              avec soin et rigueur.
            </motion.p>
          </motion.div>

          {/* ── Services grid ── */}
          <div className="grid md:grid-cols-2 gap-5">
            {services.map((service, i) => (
              <ServiceCard key={service.title} service={service} index={i} />
            ))}
          </div>

          {/* ── Bottom CTA strip ── */}
          <motion.div
            className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6 p-6 rounded-2xl"
            style={{
              background: "hsl(40 30% 97%)",
              border: "1px solid hsl(35 20% 88%)",
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div>
              <p className="font-medium text-foreground">Un projet en tête ?</p>
              <p className="text-sm text-muted-foreground mt-0.5">
                Discutons de vos besoins et trouvons la meilleure solution ensemble.
              </p>
            </div>

            <motion.a
              href="#contact"
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full text-sm font-medium flex-shrink-0 relative overflow-hidden group"
              style={{
                background: ACCENT,
                color: "white",
                boxShadow: `0 8px 28px rgba(${ACCENT_RGB},0.32), inset 0 1px 0 rgba(255,255,255,0.18)`,
              }}
              whileHover={{
                boxShadow: `0 12px 36px rgba(${ACCENT_RGB},0.48)`,
                scale: 1.03,
              }}
              whileTap={{ scale: 0.97 }}
            >
              {/* Shimmer */}
              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.15) 50%, transparent 65%)" }} />
              Démarrer un projet
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowUpRight className="h-4 w-4" />
              </motion.span>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;