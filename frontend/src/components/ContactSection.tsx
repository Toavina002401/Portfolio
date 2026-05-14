import { useState, useRef } from "react";
import { Mail, Phone, MapPin, ArrowUpRight, Linkedin, Github, Send } from "lucide-react";
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import emailjs from "@emailjs/browser";
import { ContactDecorations } from "@/components/SceneDecorations";
import { ContactBackground } from "@/components/SectionBackgrounds";

// ─── Same accent as all other sections ───────────────────────────────────────
const ACCENT     = "hsl(266 15% 50%)";
const ACCENT_RGB = "139,109,168";

// ─── Data ─────────────────────────────────────────────────────────────────────
const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "toavinawukeys@gmail.com",
    href: "mailto:toavinawukeys@gmail.com?subject=Contact%20Portfolio&body=Bonjour%20Belouh%20Andrianina,",
    color: "hsl(266 15% 50%)",
    colorLight: "hsl(266 15% 60% / 0.08)",
    colorBorder: "hsl(266 15% 60% / 0.20)",
  },
  {
    icon: Phone,
    label: "Téléphone",
    value: "+261 34 42 075 00",
    href: "tel:+261344207500",
    color: "hsl(200 60% 44%)",
    colorLight: "hsl(200 60% 55% / 0.08)",
    colorBorder: "hsl(200 60% 55% / 0.20)",
  },
  {
    icon: MapPin,
    label: "Localisation",
    value: "Antananarivo, Madagascar",
    href: null,
    color: "hsl(142 50% 38%)",
    colorLight: "hsl(142 50% 50% / 0.08)",
    colorBorder: "hsl(142 50% 50% / 0.20)",
  },
];

const socialLinks = [
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/belouh-andrianina-351064375/" },
  { icon: Github,   label: "GitHub",   href: "https://github.com/Toavina002401" },
];

// ─── Floating orb (reused pattern) ───────────────────────────────────────────
const FloatingOrb = ({ x, y, size, color, delay }: any) => (
  <motion.div
    className="absolute rounded-full pointer-events-none"
    style={{ left: x, top: y, width: size, height: size, background: color, filter: "blur(70px)" }}
    animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
    transition={{ duration: 8 + delay, repeat: Infinity, ease: "easeInOut", delay }}
  />
);

// ─── Contact info card ────────────────────────────────────────────────────────
const InfoCard = ({ item, index }: { item: typeof contactInfo[0]; index: number }) => {
  const [hovered, setHovered] = useState(false);
  const Icon = item.icon;

  const content = (
    <motion.div
      className="flex items-center gap-4 p-4 rounded-2xl group cursor-pointer"
      style={{
        background: hovered ? item.colorLight : "transparent",
        border: `1px solid ${hovered ? item.colorBorder : "transparent"}`,
        transition: "background 0.3s ease, border-color 0.3s ease",
      }}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      {/* Icon */}
      <motion.div
        className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{
          background: item.colorLight,
          border: `1px solid ${item.colorBorder}`,
          color: item.color,
        }}
        animate={hovered ? { scale: 1.1, rotate: 8 } : { scale: 1, rotate: 0 }}
        transition={{ duration: 0.25 }}
      >
        <Icon className="h-4.5 w-4.5" style={{ width: 18, height: 18 }} />
      </motion.div>

      {/* Text */}
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground uppercase tracking-widest mb-0.5">{item.label}</p>
        <p className="text-sm font-medium text-foreground truncate">{item.value}</p>
      </div>

      {/* Arrow if clickable */}
      {item.href && (
        <motion.div
          className="ml-auto flex-shrink-0 opacity-0 group-hover:opacity-100"
          animate={hovered ? { opacity: 1, x: 0 } : { opacity: 0, x: -4 }}
          transition={{ duration: 0.2 }}
        >
          <ArrowUpRight className="h-4 w-4" style={{ color: item.color }} />
        </motion.div>
      )}
    </motion.div>
  );

  return item.href ? (
    <a href={item.href} className="block no-underline">{content}</a>
  ) : (
    <div>{content}</div>
  );
};

// ─── Animated input field ─────────────────────────────────────────────────────
const Field = ({
  label, id, name, type = "text", placeholder, value, onChange, required, textarea,
}: {
  label: string; id: string; name: string; type?: string;
  placeholder: string; value: string;
  onChange: (e: any) => void; required?: boolean; textarea?: boolean;
}) => {
  const [focused, setFocused] = useState(false);
  const hasValue = value.length > 0;

  const baseStyle: React.CSSProperties = {
    width: "100%",
    background: "hsl(40 30% 97%)",
    border: `1.5px solid ${focused ? ACCENT : hasValue ? `rgba(${ACCENT_RGB},0.35)` : "hsl(35 20% 85%)"}`,
    borderRadius: "14px",
    padding: textarea ? "14px 16px" : "0 16px",
    height: textarea ? "auto" : "48px",
    fontSize: "14px",
    color: "hsl(30 10% 15%)",
    outline: "none",
    transition: "border-color 0.25s ease, box-shadow 0.25s ease",
    boxShadow: focused ? `0 0 0 3px rgba(${ACCENT_RGB},0.10)` : "none",
    resize: "none" as const,
    fontFamily: "inherit",
  };

  return (
    <div className="relative">
      {/* Floating label */}
      <motion.label
        htmlFor={id}
        className="absolute left-4 pointer-events-none text-sm font-medium select-none"
        style={{ color: focused ? ACCENT : "hsl(30 10% 40%)" }}
        animate={
          focused || hasValue
            ? { y: -22, scale: 0.82, originX: 0 }
            : { y: textarea ? 14 : 0, scale: 1, originX: 0 }
        }
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        initial={false}
      >
        {label}
      </motion.label>

      {textarea ? (
        <textarea
          id={id}
          name={name}
          placeholder={focused ? placeholder : ""}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          required={required}
          rows={5}
          style={{ ...baseStyle, paddingTop: "20px", paddingBottom: "14px" }}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          placeholder={focused ? placeholder : ""}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          required={required}
          style={{ ...baseStyle, lineHeight: "48px" }}
        />
      )}
    </div>
  );
};

// ─── Main ─────────────────────────────────────────────────────────────────────
const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        { name: formData.name, email: formData.email, subject: formData.subject, message: formData.message },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setSent(true);
      toast({ title: "Message envoyé !", description: "Je vous répondrai dans les plus brefs délais." });
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSent(false), 4000);
    } catch {
      toast({ title: "Erreur", description: "Impossible d'envoyer le message.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-32 relative overflow-hidden"
      style={{ background: "hsl(40 30% 97%)" }}
    >
      <ContactBackground/>
      <ContactDecorations />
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
            <span className="text-sm text-muted-foreground tracking-widest uppercase font-mono">05</span>
            <span className="w-12 h-[1px] bg-border" />
            <span className="text-sm text-muted-foreground tracking-widest uppercase">Contact</span>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">

            {/* ── LEFT: info ── */}
            <div>
              <motion.h2
                className="font-display text-4xl md:text-5xl font-medium leading-tight mb-6"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              >
                Parlons de votre{" "}
                <span
                  className="italic"
                  style={{ color: ACCENT, textShadow: `0 0 40px ${ACCENT}40` }}
                >
                  projet
                </span>
              </motion.h2>

              <motion.p
                className="text-muted-foreground leading-relaxed mb-10"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 }}
              >
                Vous avez une idée, un projet à concrétiser ou simplement envie de discuter ?
                Je suis à votre écoute. Envoyez-moi un message et je vous répondrai rapidement.
              </motion.p>

              {/* Contact info cards */}
              <div className="space-y-1 mb-10">
                {contactInfo.map((item, i) => (
                  <InfoCard key={item.label} item={item} index={i} />
                ))}
              </div>

              {/* Social + availability */}
              <motion.div
                className="flex items-center gap-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                {socialLinks.map((s, i) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-11 h-11 rounded-full flex items-center justify-center"
                    style={{
                      background: "hsl(266 15% 60% / 0.08)",
                      border: "1px solid hsl(266 15% 60% / 0.20)",
                      color: "hsl(30 10% 40%)",
                    }}
                    whileHover={{
                      scale: 1.1,
                      background: ACCENT,
                      color: "white",
                      borderColor: ACCENT,
                      boxShadow: `0 4px 20px rgba(${ACCENT_RGB},0.35)`,
                    }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.35 + i * 0.07 }}
                  >
                    <s.icon className="h-4 w-4" />
                  </motion.a>
                ))}

                {/* Availability badge */}
                <motion.div
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs ml-2"
                  style={{
                    background: "hsl(142 50% 50% / 0.08)",
                    border: "1px solid hsl(142 50% 50% / 0.20)",
                    color: "hsl(142 50% 35%)",
                  }}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                >
                  <motion.span
                    className="w-1.5 h-1.5 rounded-full bg-green-500"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                  />
                  Disponible pour de nouveaux projets
                </motion.div>
              </motion.div>

              {/* Mini map / location card */}
              <motion.div
                className="mt-10 p-5 rounded-2xl relative overflow-hidden"
                style={{
                  background: "hsl(230 20% 15%)",
                  border: "1px solid hsl(266 15% 60% / 0.15)",
                }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                {/* Dot grid */}
                <div className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: `radial-gradient(circle at 1px 1px, hsl(266 15% 60%) 1px, transparent 0)`,
                    backgroundSize: "24px 24px",
                  }}
                />
                <div className="relative flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "hsl(266 15% 60% / 0.15)", color: ACCENT }}
                  >
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-0.5">Basé à</p>
                    <p className="text-sm font-medium text-white">Antananarivo, Madagascar</p>
                    <p className="text-xs text-gray-500 mt-0.5">UTC+3 · Disponible en remote</p>
                  </div>
                  <motion.div
                    className="ml-auto w-2.5 h-2.5 rounded-full bg-green-400 flex-shrink-0"
                    animate={{ scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>
              </motion.div>
            </div>

            {/* ── RIGHT: form ── */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Form card */}
              <div
                className="relative rounded-3xl overflow-hidden"
                style={{
                  background: "hsl(40 30% 97%)",
                  border: "1px solid hsl(35 20% 87%)",
                  boxShadow: "0 20px 60px hsl(266 15% 40% / 0.08)",
                  padding: "2px",
                }}
              >
                {/* Top accent */}
                <motion.div
                  className="absolute top-0 left-0 right-0 h-[2px]"
                  style={{ background: `linear-gradient(90deg, transparent, ${ACCENT}, transparent)` }}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                />

                <div className="rounded-3xl p-8 space-y-7" style={{ background: "hsl(40 30% 97%)" }}>
                  <div className="grid sm:grid-cols-2 gap-7">
                    <Field
                      label="Nom complet" id="name" name="name"
                      placeholder="Jean Dupont"
                      value={formData.name} onChange={handleChange} required
                    />
                    <Field
                      label="Email" id="email" name="email" type="email"
                      placeholder="votre@email.com"
                      value={formData.email} onChange={handleChange} required
                    />
                  </div>
                  <Field
                    label="Sujet" id="subject" name="subject"
                    placeholder="De quoi souhaitez-vous parler ?"
                    value={formData.subject} onChange={handleChange} required
                  />
                  <Field
                    label="Message" id="message" name="message"
                    placeholder="Décrivez votre projet ou votre demande..."
                    value={formData.message} onChange={handleChange} required textarea
                  />

                  {/* Submit button */}
                  <motion.button
                    type="submit"
                    onClick={handleSubmit}
                    disabled={isSubmitting || sent}
                    className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl font-medium text-sm relative overflow-hidden"
                    style={{
                      background: sent ? "hsl(142 50% 38%)" : ACCENT,
                      color: "white",
                      boxShadow: `0 8px 28px rgba(${ACCENT_RGB},0.32), inset 0 1px 0 rgba(255,255,255,0.18)`,
                      transition: "background 0.4s ease",
                      cursor: isSubmitting || sent ? "not-allowed" : "pointer",
                      border: "none",
                    }}
                    whileHover={!isSubmitting && !sent ? {
                      boxShadow: `0 12px 36px rgba(${ACCENT_RGB},0.48)`,
                      scale: 1.01,
                    } : {}}
                    whileTap={!isSubmitting && !sent ? { scale: 0.98 } : {}}
                  >
                    {/* Shimmer */}
                    {!isSubmitting && !sent && (
                      <span className="absolute inset-0 pointer-events-none"
                        style={{ background: "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.12) 50%, transparent 65%)" }} />
                    )}

                    <AnimatePresence mode="wait">
                      {isSubmitting ? (
                        <motion.span
                          key="sending"
                          className="flex items-center gap-2"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                        >
                          <motion.div
                            className="w-4 h-4 rounded-full border-2 border-white border-t-transparent"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 0.7, repeat: Infinity, ease: "linear" }}
                          />
                          Envoi en cours...
                        </motion.span>
                      ) : sent ? (
                        <motion.span
                          key="sent"
                          className="flex items-center gap-2"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          ✓ Message envoyé !
                        </motion.span>
                      ) : (
                        <motion.span
                          key="idle"
                          className="flex items-center gap-2"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                        >
                          Envoyer le message
                          <motion.span
                            animate={{ x: [0, 3, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                          >
                            <Send className="h-4 w-4" />
                          </motion.span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>

                  <p className="text-center text-xs text-muted-foreground">
                    Réponse garantie sous{" "}
                    <span style={{ color: ACCENT }} className="font-medium">24h</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;