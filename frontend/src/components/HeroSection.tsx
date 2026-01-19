import { ArrowRight, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import HeroIllustration from "@/assets/images/undraw_dev-productivity_5wps.svg"; // tu peux mettre une image ou SVG animée

const HeroSection = () => {
  const isMobile = window.innerWidth < 768;

  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center justify-center bg-gradient-soft overflow-hidden pt-20"
    >
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />
      
      {/* Subtle Grid */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--foreground)) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="container mx-auto px-6 relative z-10 flex flex-col-reverse md:flex-row-reverse items-center gap-3">
        <motion.div 
          className="w-full md:w-1/2 flex justify-center"
          initial={isMobile ? false : { x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <img 
            src={HeroIllustration} 
            loading="eager"
            fetchpriority="high"
            decoding="async"
            alt="Développement Web" 
            className="w-80 md:w-full max-w-md animate-float"
          />
        </motion.div>

        <div className="w-full md:w-1/2 max-w-4xl mx-auto">
          {/* Intro Tag */}
          <motion.div 
            className="inline-flex items-center gap-3 mb-8"
            initial={isMobile ? false :{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <span className="w-12 h-[1px] bg-primary" />
            <span className="text-sm text-muted-foreground tracking-widest uppercase">
              Développeur Freelance
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1 
            className="font-display text-5xl md:text-7xl lg:text-8xl font-medium leading-[1.1] mb-8"
            initial={isMobile ? false :{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Je crée des{" "}
            <span className="italic text-primary">expériences</span>
            <br />
            web modernes
          </motion.h1>

          {/* Description */}
          <motion.p 
            className="text-lg md:text-xl text-muted-foreground max-w-xl mb-12 leading-relaxed"
            initial={isMobile ? false :{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Développeur Web Full-Stack Junior, je transforme vos idées en applications 
            web élégantes et performantes.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4"
            initial={isMobile ? false :{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Button variant="hero" size="xl" asChild>
              <a href="#projets">
                Voir mes projets
                <ArrowRight className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <a href="#contact">
                Me contacter
              </a>
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <a 
          href="#apropos" 
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ArrowDown className="h-4 w-4 group-hover:translate-y-1 transition-transform" />
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
