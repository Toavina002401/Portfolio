import { ArrowRight, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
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

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Intro Tag */}
          <div 
            className="inline-flex items-center gap-3 mb-8 animate-fade-up"
          >
            <span className="w-12 h-[1px] bg-primary" />
            <span className="text-sm text-muted-foreground tracking-widest uppercase">
              Développeur Freelance
            </span>
          </div>

          {/* Main Heading */}
          <h1 
            className="font-display text-5xl md:text-7xl lg:text-8xl font-medium leading-[1.1] mb-8 animate-fade-up"
            style={{ animationDelay: "0.1s" }}
          >
            Je crée des{" "}
            <span className="italic text-primary">expériences</span>
            <br />
            web modernes
          </h1>

          {/* Description */}
          <p 
            className="text-lg md:text-xl text-muted-foreground max-w-xl mb-12 leading-relaxed animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            Développeur Web Full-Stack Junior, je transforme vos idées en applications 
            web élégantes et performantes.
          </p>

          {/* CTA Buttons */}
          <div 
            className="flex flex-col sm:flex-row gap-4 animate-fade-up"
            style={{ animationDelay: "0.3s" }}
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
          </div>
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
