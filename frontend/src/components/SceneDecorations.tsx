import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

export const ACCENT     = "hsl(266 15% 50%)";
export const ACCENT_RGB = "139,109,168";

// ─── 1. Rotating 3D wireframe ring ───────────────────────────────────────────
export const WireRing = ({
  size = 280,
  x = "80%",
  y = "10%",
  opacity = 0.18,
  speed = 18,
  color = ACCENT_RGB,
}: {
  size?: number; x?: string; y?: string;
  opacity?: number; speed?: number; color?: string;
}) => (
  <motion.div
    className="absolute pointer-events-none"
    style={{ left: x, top: y, width: size, height: size }}
    animate={{ rotate: 360 }}
    transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
  >
    <svg viewBox="0 0 100 100" width={size} height={size} style={{ opacity }}>
      <defs>
        <radialGradient id={`rg-${size}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor={`rgb(${color})`} stopOpacity="0.8" />
          <stop offset="100%" stopColor={`rgb(${color})`} stopOpacity="0"   />
        </radialGradient>
      </defs>
      {/* Outer ellipse */}
      <ellipse cx="50" cy="50" rx="48" ry="20"
        fill="none" stroke={`rgb(${color})`} strokeWidth="0.6" strokeDasharray="2 3" />
      {/* Inner ellipse tilted */}
      <ellipse cx="50" cy="50" rx="48" ry="20"
        fill="none" stroke={`rgb(${color})`} strokeWidth="0.4" strokeDasharray="1 4"
        transform="rotate(60 50 50)" />
      <ellipse cx="50" cy="50" rx="48" ry="20"
        fill="none" stroke={`rgb(${color})`} strokeWidth="0.4" strokeDasharray="1 4"
        transform="rotate(120 50 50)" />
      {/* Vertical ring */}
      <ellipse cx="50" cy="50" rx="20" ry="48"
        fill="none" stroke={`rgb(${color})`} strokeWidth="0.5" strokeDasharray="2 3" />
      {/* Center dot */}
      <circle cx="50" cy="50" r="1.5" fill={`rgb(${color})`} opacity="0.6" />
      {/* Axis lines */}
      <line x1="2" y1="50" x2="98" y2="50" stroke={`rgb(${color})`} strokeWidth="0.3" opacity="0.4" />
      <line x1="50" y1="2" x2="50" y2="98" stroke={`rgb(${color})`} strokeWidth="0.3" opacity="0.4" />
    </svg>
  </motion.div>
);

// ─── 2. Floating 3D cube / box ───────────────────────────────────────────────
export const WireCube = ({
  size = 120,
  x = "5%",
  y = "60%",
  opacity = 0.15,
  speed = 22,
  color = ACCENT_RGB,
}: {
  size?: number; x?: string; y?: string;
  opacity?: number; speed?: number; color?: string;
}) => (
  <motion.div
    className="absolute pointer-events-none"
    style={{ left: x, top: y }}
    animate={{ rotate: [0, 360], y: [0, -18, 0] }}
    transition={{
      rotate: { duration: speed, repeat: Infinity, ease: "linear" },
      y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
    }}
  >
    <svg viewBox="0 0 80 80" width={size} height={size} style={{ opacity }}>
      {/* Front face */}
      <polygon points="20,30 60,30 60,70 20,70"
        fill="none" stroke={`rgb(${color})`} strokeWidth="0.8" />
      {/* Top face */}
      <polygon points="20,30 40,15 80,15 60,30"
        fill="none" stroke={`rgb(${color})`} strokeWidth="0.8" />
      {/* Right face */}
      <polygon points="60,30 80,15 80,55 60,70"
        fill="none" stroke={`rgb(${color})`} strokeWidth="0.8" />
      {/* Diagonals inside */}
      <line x1="20" y1="30" x2="60" y2="70" stroke={`rgb(${color})`} strokeWidth="0.3" opacity="0.5" />
      <line x1="60" y1="30" x2="20" y2="70" stroke={`rgb(${color})`} strokeWidth="0.3" opacity="0.5" />
    </svg>
  </motion.div>
);

// ─── 3. Floating triangle / pyramid ──────────────────────────────────────────
export const WireTriangle = ({
  size = 160,
  x = "70%",
  y = "70%",
  opacity = 0.12,
  speed = 14,
  color = ACCENT_RGB,
}: {
  size?: number; x?: string; y?: string;
  opacity?: number; speed?: number; color?: string;
}) => (
  <motion.div
    className="absolute pointer-events-none"
    style={{ left: x, top: y }}
    animate={{ rotate: [0, -360], y: [0, 14, 0], x: [0, -8, 0] }}
    transition={{
      rotate: { duration: speed, repeat: Infinity, ease: "linear" },
      y: { duration: 7, repeat: Infinity, ease: "easeInOut" },
      x: { duration: 5, repeat: Infinity, ease: "easeInOut" },
    }}
  >
    <svg viewBox="0 0 100 100" width={size} height={size} style={{ opacity }}>
      {/* Outer triangle */}
      <polygon points="50,5 95,90 5,90"
        fill="none" stroke={`rgb(${color})`} strokeWidth="0.8" strokeDasharray="3 2" />
      {/* Inner triangle */}
      <polygon points="50,28 78,75 22,75"
        fill="none" stroke={`rgb(${color})`} strokeWidth="0.5" />
      {/* Axis lines */}
      <line x1="50" y1="5"  x2="50" y2="90"  stroke={`rgb(${color})`} strokeWidth="0.4" opacity="0.5" />
      <line x1="5"  y1="90" x2="78" y2="47.5" stroke={`rgb(${color})`} strokeWidth="0.4" opacity="0.5" />
      <line x1="95" y1="90" x2="22" y2="47.5" stroke={`rgb(${color})`} strokeWidth="0.4" opacity="0.5" />
      {/* Center dot */}
      <circle cx="50" cy="62" r="2" fill={`rgb(${color})`} opacity="0.5" />
    </svg>
  </motion.div>
);

// ─── 4. Dot grid / matrix ─────────────────────────────────────────────────────
export const DotMatrix = ({
  x = "0%",
  y = "0%",
  cols = 8,
  rows = 6,
  gap = 28,
  opacity = 0.12,
  color = ACCENT_RGB,
  stagger = true,
}: {
  x?: string; y?: string; cols?: number; rows?: number;
  gap?: number; opacity?: number; color?: string; stagger?: boolean;
}) => {
  const dots = Array.from({ length: cols * rows }, (_, i) => ({
    cx: (i % cols) * gap,
    cy: Math.floor(i / cols) * gap,
    delay: stagger ? (i % cols + Math.floor(i / cols)) * 0.12 : 0,
  }));

  return (
    <div className="absolute pointer-events-none" style={{ left: x, top: y }}>
      <svg
        width={cols * gap}
        height={rows * gap}
        style={{ overflow: "visible" }}
      >
        {dots.map((d, i) => (
          <motion.circle
            key={i}
            cx={d.cx}
            cy={d.cy}
            r="1.5"
            fill={`rgb(${color})`}
            style={{ opacity }}
            animate={{ opacity: [opacity, opacity * 3, opacity] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: d.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>
    </div>
  );
};

// ─── 5. Diagonal grid lines ───────────────────────────────────────────────────
export const DiagonalLines = ({
  x = "-5%",
  y = "20%",
  width = "60%",
  opacity = 0.22,
  color = ACCENT_RGB,
  count = 4,
  rotate = -15,
}: {
  x?: string; y?: string; width?: string;
  opacity?: number; color?: string; count?: number; rotate?: number;
}) => (
  <div className="absolute pointer-events-none" style={{ left: x, top: y, width, overflow: "visible" }}>
    {Array.from({ length: count }).map((_, i) => (
      <motion.div
        key={i}
        style={{
          position: "absolute",
          left: 0,
          top: i * 18,
          width: "100%",
          height: "1px",
          background: `linear-gradient(90deg, transparent, rgba(${color},${opacity}), transparent)`,
          transform: `rotate(${rotate}deg)`,
          transformOrigin: "left center",
        }}
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      />
    ))}
  </div>
);

// ─── 6. Floating particle cluster ────────────────────────────────────────────
export const ParticleCluster = ({
  x = "50%",
  y = "50%",
  count = 12,
  spread = 80,
  color = ACCENT_RGB,
  opacity = 0.35,
}: {
  x?: string; y?: string; count?: number;
  spread?: number; color?: string; opacity?: number;
}) => {
  const seed = useRef(
    Array.from({ length: count }, (_, i) => ({
      ox: (Math.sin(i * 2.4) * spread),
      oy: (Math.cos(i * 2.4) * spread),
      size: 1.5 + (i % 3) * 1.2,
      dur: 4 + (i % 5),
      delay: i * 0.3,
    }))
  );

  return (
    <div className="absolute pointer-events-none" style={{ left: x, top: y }}>
      {seed.current.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            background: `rgb(${color})`,
            left: p.ox,
            top: p.oy,
            opacity,
          }}
          animate={{ y: [0, -10, 0], x: [0, 5, 0], opacity: [opacity, opacity * 2.5, opacity] }}
          transition={{ duration: p.dur, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
};

// ─── 7. Mouse-reactive 3D sphere (hero-grade) ────────────────────────────────
export const InteractiveSphere = ({
  size = 320,
  x = "65%",
  y = "15%",
  opacity = 0.14,
  color = ACCENT_RGB,
}: {
  size?: number; x?: string; y?: string; opacity?: number; color?: string;
}) => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 50, damping: 18 });
  const smy = useSpring(my, { stiffness: 50, damping: 18 });
  const rotX = useTransform(smy, [-200, 200], [-12, 12]);
  const rotY = useTransform(smx, [-200, 200], [12, -12]);

  useEffect(() => {
    const h = (e: MouseEvent) => { mx.set(e.clientX - window.innerWidth / 2); my.set(e.clientY - window.innerHeight / 2); };
    window.addEventListener("mousemove", h, { passive: true });
    return () => window.removeEventListener("mousemove", h);
  }, []);

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: x, top: y, rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        <svg viewBox="0 0 100 100" width={size} height={size} style={{ opacity }}>
          <defs>
            <radialGradient id="sphereGrad" cx="40%" cy="35%" r="55%">
              <stop offset="0%"   stopColor={`rgb(${color})`} stopOpacity="0.25" />
              <stop offset="100%" stopColor={`rgb(${color})`} stopOpacity="0"    />
            </radialGradient>
          </defs>
          {/* Outer circle */}
          <circle cx="50" cy="50" r="48" fill="none" stroke={`rgb(${color})`} strokeWidth="0.5" />
          {/* Latitude lines */}
          {[-30, -15, 0, 15, 30].map((lat, i) => {
            const ry = Math.cos((lat * Math.PI) / 180) * 48;
            const cy2 = 50 + Math.sin((lat * Math.PI) / 180) * 48;
            return (
              <ellipse key={i} cx="50" cy={cy2} rx={ry} ry={ry * 0.28}
                fill="none" stroke={`rgb(${color})`} strokeWidth="0.4"
                strokeDasharray={i === 2 ? "none" : "2 3"} />
            );
          })}
          {/* Longitude lines */}
          {[0, 30, 60, 90, 120, 150].map((lng, i) => (
            <ellipse key={i} cx="50" cy="50" rx="16" ry="48"
              fill="none" stroke={`rgb(${color})`} strokeWidth="0.4" strokeDasharray="2 3"
              transform={`rotate(${lng} 50 50)`} />
          ))}
          {/* Equator */}
          <ellipse cx="50" cy="50" rx="48" ry="13"
            fill="none" stroke={`rgb(${color})`} strokeWidth="0.7" />
          {/* Ambient fill */}
          <circle cx="50" cy="50" r="48" fill="url(#sphereGrad)" />
          {/* Pole dots */}
          <circle cx="50" cy="2"  r="1.5" fill={`rgb(${color})`} opacity="0.6" />
          <circle cx="50" cy="98" r="1.5" fill={`rgb(${color})`} opacity="0.6" />
        </svg>
      </motion.div>
    </motion.div>
  );
};

// ─── 8. Corner bracket decoration ─────────────────────────────────────────────
export const CornerBracket = ({
  x = "0%",
  y = "0%",
  size = 60,
  color = ACCENT_RGB,
  opacity = 0.25,
  flip = false,
}: {
  x?: string; y?: string; size?: number;
  color?: string; opacity?: number; flip?: boolean;
}) => (
  <motion.div
    className="absolute pointer-events-none"
    style={{ left: x, top: y, transform: flip ? "rotate(180deg)" : "none" }}
    initial={{ opacity: 0, scale: 0.7 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
  >
    <svg viewBox="0 0 60 60" width={size} height={size} style={{ opacity }}>
      <path d="M5 55 L5 5 L55 5" fill="none" stroke={`rgb(${color})`} strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="5" cy="5" r="2.5" fill={`rgb(${color})`} />
    </svg>
  </motion.div>
);

// ─── 9. Scan line (horizontal sweep) ─────────────────────────────────────────
export const ScanLine = ({
  color = ACCENT_RGB,
  opacity = 0.06,
  duration = 6,
}: {
  color?: string; opacity?: number; duration?: number;
}) => (
  <motion.div
    className="absolute left-0 right-0 pointer-events-none h-[1px]"
    style={{ background: `linear-gradient(90deg, transparent, rgb(${color}), transparent)`, opacity }}
    initial={{ top: "0%" }}
    animate={{ top: ["0%", "100%", "0%"] }}
    transition={{ duration, repeat: Infinity, ease: "linear" }}
  />
);

// ─── PRESET COMBOS — drop one line into any section ──────────────────────────

/** Hero section — interactive sphere + rings + dots */
export const HeroDecorations = () => (
  <>
    <InteractiveSphere size={360} x="62%" y="8%"  opacity={0.15} />
    <WireRing          size={200} x="4%"  y="55%" opacity={0.28} speed={25} />
    <WireTriangle      size={120} x="85%" y="70%" opacity={0.211} speed={18} />
    <DotMatrix         x="2%"    y="8%"  cols={5} rows={4} gap={26} opacity={0.20} />
    {/* <DiagonalLines     x="-5%"   y="22%" opacity={0.18} count={3} />
    <DiagonalLines     x="45%"   y="72%" opacity={0.12} count={2} rotate={15} /> */}
    {/* <CornerBracket     x="2%"    y="88%" size={50} opacity={0.18} />
    <CornerBracket     x="93%"   y="4%"  size={50} opacity={0.18} flip /> */}
    <ScanLine          opacity={0.04} duration={8} />
  </>
);

/** About section */
export const AboutDecorations = () => (
  <>
    <WireRing     size={260} x="-6%"  y="12%" opacity={0.20} speed={28} />
    <WireCube     size={110} x="85%"  y="60%" opacity={0.33} speed={20} />
    <DotMatrix    x="80%"   y="5%"   cols={6} rows={5} gap={24} opacity={0.20} />
    <DiagonalLines x="-5%"  y="50%"  opacity={0.15} count={3} rotate={-12} />
    {/* <CornerBracket x="90%"  y="85%"  size={48} opacity={0.16} flip /> */}
    <ParticleCluster x="80%" y="30%" count={8} spread={50} opacity={0.95} />
  </>
);

/** Skills section */
export const SkillsDecorations = () => (
  <>
    <WireTriangle size={200} x="80%"  y="5%"  opacity={0.211} speed={20} />
    <WireCube     size={130} x="2%"   y="65%" opacity={0.33} speed={24} />
    <DotMatrix    x="2%"    y="5%"   cols={7} rows={4} gap={26} opacity={0.20} />
    {/* <DiagonalLines x="40%"  y="-2%"  opacity={0.14} count={3} rotate={-18} /> */}
    {/* <CornerBracket x="1%"   y="2%"   size={52} opacity={0.15} /> */}
    <ScanLine      opacity={0.035} duration={10} />
  </>
);

/** Projects section */
export const ProjectsDecorations = () => (
  <>
    <WireRing     size={240} x="82%"  y="15%" opacity={0.20} speed={22} />
    <WireTriangle size={140} x="3%"   y="70%" opacity={0.211} speed={16} />
    <DotMatrix    x="84%"   y="70%"  cols={5} rows={5} gap={22} opacity={0.20} />
    <DiagonalLines x="-5%"  y="35%"  opacity={0.15} count={4} />
    {/* <CornerBracket x="90%"  y="5%"   size={50} opacity={0.15} flip /> */}
    <ParticleCluster x="5%" y="20%"  count={10} spread={60} opacity={0.95} />
  </>
);

/** Services section */
export const ServicesDecorations = () => (
  <>
    <WireCube     size={140} x="84%"  y="8%"  opacity={0.33} speed={19} />
    <WireRing     size={200} x="2%"   y="40%" opacity={0.20} speed={26} />
    <DotMatrix    x="78%"   y="55%"  cols={6} rows={4} gap={24} opacity={0.20} />
    <DiagonalLines x="50%"  y="80%"  opacity={0.13} count={3} rotate={12} />
    {/* <CornerBracket x="1%"   y="85%"  size={52} opacity={0.16} /> */}
    <ScanLine      opacity={0.032} duration={9} />
  </>
);

/** Contact section */
export const ContactDecorations = () => (
  <>
    <InteractiveSphere size={280} x="72%"  y="5%"  opacity={0.15} />
    <WireCube          size={110} x="3%"   y="55%" opacity={0.33} speed={21} />
    <DotMatrix         x="3%"    y="5%"   cols={5} rows={4} gap={24} opacity={0.20} />
    <DiagonalLines     x="-5%"   y="70%"  opacity={0.14} count={3} rotate={-14} />
    {/* <CornerBracket     x="90%"   y="88%"  size={48} opacity={0.15} flip /> */}
    <ParticleCluster   x="85%"   y="65%"  count={9} spread={45} opacity={0.95} />
  </>
);
