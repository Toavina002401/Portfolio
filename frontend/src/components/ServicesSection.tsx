import { ArrowUpRight } from "lucide-react";

const services = [
  {
    number: "01",
    title: "Applications Web Sur Mesure",
    description: "Développement d'applications web complexes et évolutives, parfaitement adaptées à vos processus métier.",
  },
  {
    number: "02",
    title: "Sites Web Professionnels",
    description: "Création de sites vitrines élégants et performants pour valoriser votre image de marque.",
  },
  {
    number: "03",
    title: "Développement d'API",
    description: "Conception d'APIs RESTful robustes et sécurisées pour connecter vos systèmes.",
  },
  {
    number: "04",
    title: "Maintenance & Évolution",
    description: "Accompagnement continu pour faire évoluer et optimiser vos applications existantes.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-32 bg-card relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="flex items-center gap-4 mb-16">
            <span className="text-sm text-muted-foreground tracking-widest uppercase">04</span>
            <span className="w-12 h-[1px] bg-border" />
            <span className="text-sm text-muted-foreground tracking-widest uppercase">Services</span>
          </div>

          <div className="mb-20">
            <h2 className="font-display text-4xl md:text-5xl font-medium leading-tight max-w-2xl">
              Ce que je peux <span className="italic text-primary">faire</span> pour vous
            </h2>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service) => (
              <a
                key={service.title}
                href="#contact"
                className="group block p-8 bg-background rounded-2xl border border-border hover:border-primary/30 hover:shadow-medium transition-all duration-500"
              >
                <div className="flex items-start justify-between mb-6">
                  <span className="text-sm text-primary font-medium">{service.number}</span>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:rotate-45 transition-all duration-300" />
                </div>
                
                <h3 className="font-display text-xl md:text-2xl font-medium mb-4 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
