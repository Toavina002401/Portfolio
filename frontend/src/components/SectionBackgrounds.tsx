import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// ─── Shared tokens ────────────────────────────────────────────────────────────
const ACCENT_RGB  = "139,109,168";  // violet
const BLUE_RGB    = "45,140,170";   // cyan-blue
const GREEN_RGB   = "49,153,90";    // green
const AMBER_RGB   = "200,140,20";   // amber

// ─── 1. HERO — animated gradient + noise + mouse radial ──────────────────────
export const HeroBackground = () => {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const smx = useSpring(mx, { stiffness: 40, damping: 20 });
  const smy = useSpring(my, { stiffness: 40, damping: 20 });

  useEffect(() => {
    const h = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth);
      my.set(e.clientY / window.innerHeight);
    };
    window.addEventListener("mousemove", h, { passive: true });
    return () => window.removeEventListener("mousemove", h);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Base warm off-white */}
      <div className="absolute inset-0" style={{ background: "hsl(40 30% 97%)" }} />

      {/* Slow-breathing radial gradient mesh — 3 layers */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            `radial-gradient(ellipse 70% 55% at 75% 40%, hsla(266,40%,65%,0.14) 0%, transparent 65%),
             radial-gradient(ellipse 50% 40% at 15% 70%, hsla(200,60%,65%,0.10) 0%, transparent 60%),
             radial-gradient(ellipse 40% 35% at 50% 100%, hsla(38,80%,60%,0.08) 0%, transparent 55%)`,
            `radial-gradient(ellipse 60% 65% at 80% 30%, hsla(266,40%,65%,0.18) 0%, transparent 65%),
             radial-gradient(ellipse 55% 45% at 10% 60%, hsla(200,60%,65%,0.12) 0%, transparent 60%),
             radial-gradient(ellipse 45% 40% at 55% 95%, hsla(38,80%,60%,0.10) 0%, transparent 55%)`,
            `radial-gradient(ellipse 70% 55% at 75% 40%, hsla(266,40%,65%,0.14) 0%, transparent 65%),
             radial-gradient(ellipse 50% 40% at 15% 70%, hsla(200,60%,65%,0.10) 0%, transparent 60%),
             radial-gradient(ellipse 40% 35% at 50% 100%, hsla(38,80%,60%,0.08) 0%, transparent 55%)`,
          ],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Mouse-driven spotlight */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: useTransform(
            [smx, smy],
            ([x, y]: number[]) =>
              `radial-gradient(circle 500px at ${x * 100}% ${y * 100}%, rgba(${ACCENT_RGB},0.06) 0%, transparent 60%)`
          ),
        }}
      />

      {/* Vignette edges */}
      <div className="absolute inset-0" style={{
        background: "radial-gradient(ellipse 90% 90% at 50% 50%, transparent 50%, hsl(40 25% 93% / 0.4) 100%)",
      }} />

      {/* Subtle noise texture */}
      <div className="absolute inset-0 opacity-[0.025]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundSize: "180px 180px",
      }} />
    </div>
  );
};

// ─── 2. ABOUT — left-to-right warm sweep + corner glows ──────────────────────
export const AboutBackground = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    <div className="absolute inset-0" style={{ background: "hsl(40 30% 97%)" }} />

    {/* Pulsing radial (OPPOSÉ: swap left/right + accent/blue inversé) */}
    <motion.div
      className="absolute inset-0"
      animate={{
        background: [
          `radial-gradient(ellipse 70% 60% at 25% 50%, rgba(${BLUE_RGB},0.09) 0%, transparent 60%),
           radial-gradient(ellipse 50% 40% at 85% 30%, rgba(${ACCENT_RGB},0.07) 0%, transparent 50%)`,

          `radial-gradient(ellipse 70% 60% at 25% 50%, rgba(${BLUE_RGB},0.14) 0%, transparent 60%),
           radial-gradient(ellipse 50% 40% at 85% 30%, rgba(${ACCENT_RGB},0.10) 0%, transparent 50%)`,

          `radial-gradient(ellipse 70% 60% at 25% 50%, rgba(${BLUE_RGB},0.09) 0%, transparent 60%),
           radial-gradient(ellipse 50% 40% at 85% 30%, rgba(${ACCENT_RGB},0.07) 0%, transparent 50%)`,
        ],
      }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
    />

    {/* Rotating ring (OPPOSÉ color) */}
    <motion.div
      className="absolute -left-40 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full"
      style={{
        background: `conic-gradient(from 0deg, transparent 60%, rgba(${BLUE_RGB},0.08) 70%, transparent 80%)`,
        filter: "blur(20px)",
      }}
      animate={{ rotate: -360 }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
    />
  </div>
);

// ─── 3. SKILLS — cool blue-tinted card bg + grid pulse ───────────────────────
export const SkillsBackground = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    <div className="absolute inset-0" style={{ background: "hsl(40 30% 97%)" }} />

    {/* Animated conic gradient sweep */}
    <motion.div
      className="absolute inset-0"
      animate={{
        background: [
          `radial-gradient(ellipse 80% 50% at 50% 30%, hsla(266,35%,65%,0.09) 0%, transparent 55%),
           radial-gradient(ellipse 60% 40% at 80% 75%, hsla(200,55%,65%,0.08) 0%, transparent 50%)`,
          `radial-gradient(ellipse 80% 50% at 50% 30%, hsla(266,35%,65%,0.13) 0%, transparent 55%),
           radial-gradient(ellipse 60% 40% at 80% 70%, hsla(200,55%,65%,0.11) 0%, transparent 50%)`,
          `radial-gradient(ellipse 80% 50% at 50% 30%, hsla(266,35%,65%,0.09) 0%, transparent 55%),
           radial-gradient(ellipse 60% 40% at 80% 70%, hsla(200,55%,65%,0.08) 0%, transparent 50%)`,
        ],
      }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    />

    {/* Animated dot grid that pulses */}
    <motion.div
      className="absolute inset-0"
      style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, rgba(${ACCENT_RGB},0.12) 1px, transparent 0)`,
        backgroundSize: "48px 48px",
      }}
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    />

    {/* Center glow strip */}
    <motion.div
      className="absolute left-0 right-0 h-64 top-1/2 -translate-y-1/2"
      style={{ background: `radial-gradient(ellipse 100% 100% at 50% 50%, rgba(${ACCENT_RGB},0.05) 0%, transparent 70%)` }}
      animate={{ opacity: [0.5, 1, 0.5], scaleY: [0.8, 1.2, 0.8] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
    />
  </div>
);

// ─── 4. PROJECTS — deep warm + side glow rails ───────────────────────────────
export const ProjectsBackground = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    <div className="absolute inset-0" style={{ background: "hsl(40 30% 97%)" }} />

    {/* Vertical rail glows on edges */}
    <motion.div
      className="absolute top-0 bottom-0 left-0 w-1"
      style={{ background: `linear-gradient(to bottom, transparent, rgba(${ACCENT_RGB},0.25), transparent)` }}
      animate={{ opacity: [0.4, 0.9, 0.4], scaleY: [0.6, 1, 0.6] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.div
      className="absolute top-0 bottom-0 right-0 w-1"
      style={{ background: `linear-gradient(to bottom, transparent, rgba(${BLUE_RGB},0.20), transparent)` }}
      animate={{ opacity: [0.3, 0.7, 0.3], scaleY: [0.7, 1, 0.7] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
    />

    {/* Large rotating radial sweep */}
    <motion.div
      className="absolute inset-0"
      animate={{
        background: [
          `radial-gradient(ellipse 65% 45% at 20% 25%, rgba(${ACCENT_RGB},0.08) 0%, transparent 55%),
           radial-gradient(ellipse 55% 40% at 85% 75%, rgba(${GREEN_RGB},0.07) 0%, transparent 50%)`,
          `radial-gradient(ellipse 65% 45% at 25% 30%, rgba(${ACCENT_RGB},0.12) 0%, transparent 55%),
           radial-gradient(ellipse 55% 40% at 80% 70%, rgba(${GREEN_RGB},0.10) 0%, transparent 50%)`,
          `radial-gradient(ellipse 65% 45% at 20% 25%, rgba(${ACCENT_RGB},0.08) 0%, transparent 55%),
           radial-gradient(ellipse 55% 40% at 85% 75%, rgba(${GREEN_RGB},0.07) 0%, transparent 50%)`,
        ],
      }}
      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
    />

    {/* Horizontal scan line */}
    <motion.div
      className="absolute left-0 right-0 h-px"
      style={{ background: `linear-gradient(90deg, transparent, rgba(${ACCENT_RGB},0.15), transparent)` }}
      animate={{ top: ["0%", "100%"] }}
      transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
    />
  </div>
);

// ─── 5. SERVICES — multi-color quadrant glow ──────────────────────────────────
export const ServicesBackground = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    <div className="absolute inset-0" style={{ background: "hsl(40 30% 97%)" }} />

    {/* 4 corner glows matching service card colors */}
    {[
      { x: "0%",   y: "10%",   color: ACCENT_RGB, delay: 0   },
      { x: "75%",  y: "5%",   color: BLUE_RGB,   delay: 1.5 },
      { x: "0%",   y: "60%",  color: GREEN_RGB,  delay: 3   },
      { x: "75%",  y: "60%",  color: AMBER_RGB,  delay: 4.5 },
    ].map(({ x, y, color, delay }, i) => (
      <motion.div
        key={i}
        className="absolute w-72 h-72 rounded-full"
        style={{
          left: x, top: y,
          background: `radial-gradient(circle, rgba(${color},0.10) 0%, transparent 70%)`,
          filter: "blur(50px)",
        }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 7 + i, repeat: Infinity, ease: "easeInOut", delay }}
      />
    ))}

    {/* Center cross-hatch pulse */}
    <motion.div
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-px"
      style={{ background: `linear-gradient(90deg, transparent, rgba(${ACCENT_RGB},0.10), transparent)` }}
      animate={{ opacity: [0.3, 0.8, 0.3] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.div
      className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
      style={{ background: `linear-gradient(to bottom, transparent, rgba(${ACCENT_RGB},0.08), transparent)` }}
      animate={{ opacity: [0.3, 0.7, 0.3] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
    />

    {/* Noise */}
    <div className="absolute inset-0 opacity-[0.02]" style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
      backgroundSize: "180px 180px",
    }} />
  </div>
);

// ─── 6. CONTACT — dark-tinted focus zone + rotating rings ────────────────────
export const ContactBackground = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    <div className="absolute inset-0" style={{ background: "hsl(40 30% 97%)" }} />

    {/* Pulsing radial from center-left (form area) */}
    <motion.div
      className="absolute inset-0"
      animate={{
        background: [
          `radial-gradient(ellipse 70% 60% at 75% 50%, rgba(${ACCENT_RGB},0.09) 0%, transparent 60%),
           radial-gradient(ellipse 50% 40% at 15% 30%, rgba(${BLUE_RGB},0.07) 0%, transparent 50%)`,
          `radial-gradient(ellipse 70% 60% at 75% 50%, rgba(${ACCENT_RGB},0.14) 0%, transparent 60%),
           radial-gradient(ellipse 50% 40% at 15% 30%, rgba(${BLUE_RGB},0.10) 0%, transparent 50%)`,
          `radial-gradient(ellipse 70% 60% at 75% 50%, rgba(${ACCENT_RGB},0.09) 0%, transparent 60%),
           radial-gradient(ellipse 50% 40% at 15% 30%, rgba(${BLUE_RGB},0.07) 0%, transparent 50%)`,
        ],
      }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
    />

    {/* Bottom horizon glow */}
    <motion.div
      className="absolute bottom-0 left-0 right-0 h-48"
      style={{ background: `linear-gradient(to top, rgba(${ACCENT_RGB},0.06), transparent)` }}
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    />

    {/* Rotating conic ring */}
    <motion.div
      className="absolute -right-40 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full"
      style={{
        background: `conic-gradient(from 0deg, transparent 60%, rgba(${ACCENT_RGB},0.08) 70%, transparent 80%)`,
        filter: "blur(20px)",
      }}
      animate={{ rotate: 360 }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
    />
  </div>
);

// ─── 7. FOOTER — deep dark base ───────────────────────────────────────────────
export const FooterBackground = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    <div className="absolute inset-0" style={{ background: "hsl(230 20% 13%)" }} />

    {/* Subtle top radial from accent */}
    <motion.div
      className="absolute top-0 left-1/4 w-96 h-48"
      style={{ background: `radial-gradient(ellipse, rgba(${ACCENT_RGB},0.08) 0%, transparent 70%)`, filter: "blur(30px)" }}
      animate={{ opacity: [0.5, 0.9, 0.5], x: [0, 20, 0] }}
      transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
    />

    {/* Bottom-right glow */}
    <motion.div
      className="absolute bottom-0 right-1/4 w-72 h-36"
      style={{ background: `radial-gradient(ellipse, rgba(${BLUE_RGB},0.07) 0%, transparent 70%)`, filter: "blur(30px)" }}
      animate={{ opacity: [0.4, 0.8, 0.4] }}
      transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 2 }}
    />

    {/* Scan line — very subtle */}
    <motion.div
      className="absolute left-0 right-0 h-px"
      style={{ background: `linear-gradient(90deg, transparent, rgba(${ACCENT_RGB},0.12), transparent)` }}
      animate={{ top: ["0%", "100%"] }}
      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
    />
  </div>
);
