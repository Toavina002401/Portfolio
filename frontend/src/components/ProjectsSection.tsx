import { ArrowUpRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import cemprojet from "@/assets/images/cemprojet.jpg"
import javamvc from "@/assets/images/mvc.png"

const projects = [
  {
    number: "01",
    title: "Gestion d’un compte épargne individuelle de précaution",
    description: "Application développée à la Caisse d’Épargne de Madagascar (CEM) pour la gestion des comptes d’épargne, des opérations et des paramètres, avec prise en charge du mode hors connexion.",
    image: cemprojet,
    technologies: ["React", "TypeScript","Tailwind CSS", "Oracle Database", "ASP.NET Core","REST APIs"],
    year: "2025",
    github: "https://github.com/Toavina002401/Projet-CEM/tree/dev",
    demo: "#",
  },
  {
    number: "02",
    title: "Application de gestion avec intégration ERP",
    description: "Développement d’une application communiquant avec ERPNext pour accéder aux données, automatiser certaines opérations et améliorer la gestion.",    
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop",
    technologies: ["Python","ERPNext", "Symfony", "REST APIs","HTML5 / CSS3","Bootstrap"],
    year: "2025",
    github: "https://github.com/Toavina002401/Evaluation1/tree/Dev",
    demo: "#",
  },
  {
    number: "03",
    title: "Solution backend & plateforme fintech",
    description: "Projet full-stack intégrant un fournisseur d'identité sécurisé (API REST Symfony) et une plateforme web d'achat/vente de cryptomonnaies avec Spring Boot et front-end interactif.",    
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    technologies: ["React","TypeScript", "Symfony","Spring Boot", "Docker","Swagger","PostgreSQL","Firebase"],
    year: "2025",
    github: "https://github.com/Toavina002401/Projet-Cloud-S5",
    demo: "#",
  },
  {
    number: "04",
    title: "Mini-framework Java MVC",
    description: "Développement d'un framework Java inspiré de Spring MVC, avec gestion des routes, controllers, injection de dépendances et traitement des requêtes HTTP.",
    image: javamvc,
    technologies: ["Java","Servlet","MVC"],
    year: "2025",
    github: "https://github.com/Toavina002401/ProjetSprint",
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
            Quelques <span className="italic text-primary">réalisations récentes</span>
            </h2>
            <Button variant="heroOutline" size="lg" asChild>
              <a href="https://github.com/Toavina002401?tab=repositories" target="_blank" rel="noopener noreferrer">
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
                    onClick={(e) => e.preventDefault()} // Empêche le clic
                    className="inline-flex items-center gap-2 text-muted-foreground font-medium cursor-not-allowed transition-colors group"
                  >
                    Voir le projet
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-muted-foreground transition-transform rotate-0" />
                  </a>

                    <a 
                      href={project.github}
                      className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                      target="_blank"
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
