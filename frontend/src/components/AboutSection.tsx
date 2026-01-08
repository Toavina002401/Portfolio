import { ArrowUpRight } from "lucide-react";

const stats = [
  { number: "+4", label: "Année de formation en développement web" },
  { number: "+20", label: "Projets réalisés : personnels, scolaires et stage" },
  { number: "100%", label: "Motivation et engagement" },
];

const AboutSection = () => {
  return (
    <section id="apropos" className="py-32 bg-background relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="flex items-center gap-4 mb-16">
            <span className="text-sm text-muted-foreground tracking-widest uppercase">01</span>
            <span className="w-12 h-[1px] bg-border" />
            <span className="text-sm text-muted-foreground tracking-widest uppercase">À propos</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Content */}
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-medium leading-tight mb-8">
                Passionné par le code,{" "}
                <span className="italic text-primary">dévoué</span> à vos projets
              </h2>
              
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  Titulaire d'une <strong className="text-foreground font-medium">licence en informatique</strong> avec 
                  spécialisation en développement, je me suis naturellement orienté vers le freelance 
                  pour accompagner les entreprises dans leur transformation digitale.
                </p>
                <p>
                  Mon expertise couvre l'ensemble du développement web : des interfaces utilisateur 
                  réactives aux architectures backend robustes, en passant par les APIs et la 
                  gestion de bases de données.
                </p>
                <p>
                  Ce qui me caractérise ? Une <strong className="text-foreground font-medium">approche méthodique</strong>, 
                  une communication transparente, et un engagement total pour livrer des solutions 
                  qui dépassent vos attentes.
                </p>
              </div>

              {/* CTA Link */}
              <a 
                href="#contact" 
                className="inline-flex items-center gap-2 mt-8 text-primary font-medium hover:gap-3 transition-all group"
              >
                Travaillons ensemble
                <ArrowUpRight className="h-4 w-4 group-hover:rotate-45 transition-transform" />
              </a>
            </div>

            {/* Right Content - Stats */}
            <div className="lg:pl-16">
              <div className="space-y-12">
                {stats.map((stat, index) => (
                  <div 
                    key={stat.label}
                    className="border-l-2 border-primary/20 pl-8 hover:border-primary transition-colors"
                  >
                    <div className="font-display text-5xl md:text-6xl font-medium text-foreground mb-2">
                      {stat.number}
                    </div>
                    <div className="text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
