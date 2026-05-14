import { ArrowUp, Mail, Github, Linkedin, ExternalLink } from "lucide-react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";
import Logo from "./ui/logo";

// ─── Same accent as all sections ─────────────────────────────────────────────
const ACCENT     = "hsl(266 15% 50%)";
const ACCENT_RGB = "139,109,168";

// ─── Nav links ────────────────────────────────────────────────────────────────
const navLinks = [
  { href: "#accueil",    label: "Accueil"      },
  { href: "#apropos",    label: "À propos"     },
  { href: "#competences",label: "Compétences"  },
  { href: "#projets",    label: "Projets"      },
  { href: "#services",   label: "Services"     },
  { href: "#contact",    label: "Contact"      },
];

const socialLinks = [
  { icon: Github,   label: "GitHub",   href: "https://github.com/Toavina002401" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/belouh-andrianina-351064375/" },
  { icon: Mail,     label: "Email",    href: "mailto:toavinawukeys@gmail.com" },
];

// ─── Magnetic scroll-to-top button ───────────────────────────────────────────
const ScrollTopBtn = ({ onClick }: { onClick: () => void }) => {
  const ref = useRef<HTMLButtonElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 200, damping: 18 });
  const sy = useSpring(my, { stiffness: 200, damping: 18 });

  const move = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left - r.width  / 2) * 0.3);
    my.set((e.clientY - r.top  - r.height / 2) * 0.3);
  };
  const leave = () => { mx.set(0); my.set(0); };

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      onMouseMove={move}
      onMouseLeave={leave}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.93 }}
      className="group relative flex flex-col items-center gap-2 focus:outline-none"
      aria-label="Retour en haut"
    >
      <motion.div
        className="w-12 h-12 rounded-full flex items-center justify-center relative overflow-hidden"
        style={{
          background: `rgba(${ACCENT_RGB}, 0.08)`,
          border: `1.5px solid rgba(${ACCENT_RGB}, 0.25)`,
          color: ACCENT,
        }}
        whileHover={{
          background: ACCENT,
          color: "white",
          borderColor: ACCENT,
          boxShadow: `0 8px 28px rgba(${ACCENT_RGB}, 0.40)`,
        }}
        transition={{ duration: 0.25 }}
      >
        {/* Shimmer */}
        <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.15), transparent)" }} />
        <motion.div
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowUp className="h-4 w-4 relative z-10" />
        </motion.div>
      </motion.div>
      <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors tracking-wide">
        Haut
      </span>
    </motion.button>
  );
};

// ─── Main Footer ──────────────────────────────────────────────────────────────
const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative overflow-hidden" style={{ background: "hsl(230 20% 13%)" }}>

      {/* ── Top accent line ── */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px]"
        style={{ background: `linear-gradient(90deg, transparent, rgba(${ACCENT_RGB},0.5), transparent)` }}
      />

      {/* ── Ambient orbs ── */}
      <div className="absolute -top-20 left-1/4 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: `rgba(${ACCENT_RGB},0.05)`, filter: "blur(60px)" }} />
      <div className="absolute -bottom-10 right-1/4 w-60 h-60 rounded-full pointer-events-none"
        style={{ background: "rgba(45,140,170,0.05)", filter: "blur(60px)" }} />

      {/* ── Dot grid overlay ── */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(266 15% 60%) 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />

      {/* ── Main content ── */}
      <div className="relative z-10 container mx-auto px-6 pt-16 pb-8">
        <div className="max-w-6xl mx-auto">

          {/* ── Top row: Logo + tagline | Nav | Social ── */}
          <div className="grid md:grid-cols-3 gap-12 mb-14">

            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Logo />
              <p className="text-sm mt-4 leading-relaxed" style={{ color: "hsl(0 0% 55%)" }}>
                Développeur Web Full-Stack Junior — je transforme vos idées en applications
                élégantes et performantes.
              </p>

              {/* Availability badge */}
              <motion.div
                className="inline-flex items-center gap-2 mt-5 px-3 py-1.5 rounded-full text-xs"
                style={{
                  background: "rgba(49,153,90,0.10)",
                  border: "1px solid rgba(49,153,90,0.22)",
                  color: "hsl(142 50% 55%)",
                }}
              >
                <motion.span
                  className="w-1.5 h-1.5 rounded-full bg-green-400"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                />
                Disponible pour nouveaux projets
              </motion.div>
            </motion.div>

            {/* Nav links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              <p className="text-xs font-mono uppercase tracking-widest mb-5" style={{ color: ACCENT }}>
                Navigation
              </p>
              <ul className="space-y-3">
                {navLinks.map((link, i) => (
                  <motion.li key={link.href}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + i * 0.06 }}
                  >
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-sm transition-colors duration-200"
                      style={{ color: "hsl(0 0% 50%)" }}
                    >
                      <motion.span
                        className="w-0 h-[1px] rounded-full group-hover:w-4 transition-all duration-300"
                        style={{ background: ACCENT }}
                      />
                      <span className="group-hover:text-white transition-colors">{link.label}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Contact + socials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <p className="text-xs font-mono uppercase tracking-widest mb-5" style={{ color: ACCENT }}>
                Contact
              </p>

              <div className="space-y-3 mb-7">
                {[
                  { label: "toavinawukeys@gmail.com", href: "mailto:toavinawukeys@gmail.com" },
                  { label: "+261 34 42 075 00",        href: "tel:+261344207500" },
                  { label: "Antananarivo, Madagascar",  href: null },
                ].map((item, i) => (
                  <motion.div key={item.label}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.25 + i * 0.07 }}
                  >
                    {item.href ? (
                      <a
                        href={item.href}
                        className="group inline-flex items-center gap-1.5 text-sm transition-colors"
                        style={{ color: "hsl(0 0% 50%)" }}
                      >
                        <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: ACCENT }} />
                        <span className="group-hover:text-white transition-colors">{item.label}</span>
                      </a>
                    ) : (
                      <p className="text-sm" style={{ color: "hsl(0 0% 50%)" }}>{item.label}</p>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Social icons */}
              <div className="flex gap-3">
                {socialLinks.map((s, i) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-9 h-9 rounded-full flex items-center justify-center transition-all"
                    style={{
                      background: `rgba(${ACCENT_RGB}, 0.08)`,
                      border: `1px solid rgba(${ACCENT_RGB}, 0.18)`,
                      color: "hsl(0 0% 55%)",
                    }}
                    whileHover={{
                      background: ACCENT,
                      color: "white",
                      borderColor: ACCENT,
                      scale: 1.12,
                      boxShadow: `0 4px 18px rgba(${ACCENT_RGB},0.4)`,
                    }}
                    whileTap={{ scale: 0.93 }}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.35 + i * 0.07 }}
                  >
                    <s.icon className="h-3.5 w-3.5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ── Divider ── */}
          <div
            className="w-full h-px mb-8"
            style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)" }}
          />

          {/* ── Bottom row ── */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

            {/* Copyright */}
            <motion.p
              className="text-xs text-center"
              style={{ color: "hsl(0 0% 38%)" }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              © {currentYear}{" "}
              <span style={{ color: "hsl(0 0% 55%)" }}>Belouh Andrianina</span>
              {" "}· Tous droits réservés
            </motion.p>

            {/* Scroll to top */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <ScrollTopBtn onClick={scrollToTop} />
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;