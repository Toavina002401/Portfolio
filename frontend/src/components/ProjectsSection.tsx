import { ArrowUpRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    number: "01",
    title: "Plateforme E-Commerce",
    description: "Solution e-commerce complète avec gestion des produits, panier intelligent et paiement sécurisé via Stripe.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    year: "2024",
    github: "#",
    demo: "#",
  },
  {
    number: "02",
    title: "Application de Gestion",
    description: "Outil de gestion de projet avec tableaux Kanban, collaboration en temps réel et suivi des performances.",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&h=600&fit=crop",
    technologies: ["Vue.js", "Laravel", "MySQL", "WebSocket"],
    year: "2024",
    github: "#",
    demo: "#",
  },
  {
    number: "03",
    title: "Dashboard Analytics",
    description: "Interface d'analyse de données avec visualisations interactives et génération de rapports automatisés.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    technologies: ["React", "TypeScript", "D3.js", "PostgreSQL"],
    year: "2023",
    github: "#",
    demo: "#",
  },
  {
    number: "04",
    title: "API REST Blog",
    description: "Backend complet pour système de blog avec authentification JWT, gestion des médias et documentation Swagger.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop",
    technologies: ["Node.js", "Express", "PostgreSQL", "JWT"],
    year: "2023",
    github: "#",
    demo: "#",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projets" className="py-32 bg-background relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="flex items-center gap-4 mb-16">
            <span className="text-sm text-muted-foreground tracking-widest uppercase">03</span>
            <span className="w-12 h-[1px] bg-border" />
            <span className="text-sm text-muted-foreground tracking-widest uppercase">Projets</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-20">
            <h2 className="font-display text-4xl md:text-5xl font-medium leading-tight max-w-xl">
              Quelques <span className="italic text-primary">réalisations</span> récentes
            </h2>
            <Button variant="heroOutline" size="lg" asChild>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4" />
                Voir tout sur GitHub
              </a>
            </Button>
          </div>

          {/* Projects List */}
          <div className="space-y-24">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image */}
                <div className={`relative group overflow-hidden rounded-2xl ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />
                  
                  {/* Year Badge */}
                  <div className="absolute top-6 left-6 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
                    {project.year}
                  </div>
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <span className="font-display text-6xl font-light text-primary/20 mb-4 block">
                    {project.number}
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl font-medium mb-4">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="bg-secondary text-secondary-foreground px-4 py-1.5 rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4">
                    <a 
                      href={project.demo}
                      className="inline-flex items-center gap-2 text-foreground font-medium hover:text-primary transition-colors group"
                    >
                      Voir le projet
                      <ArrowUpRight className="h-4 w-4 group-hover:rotate-45 transition-transform" />
                    </a>
                    <a 
                      href={project.github}
                      className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Github className="h-4 w-4" />
                      Code source
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
