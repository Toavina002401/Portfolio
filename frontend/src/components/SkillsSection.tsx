import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const skillCategories = [
  {
    title: "Front-end",
    skills: ["HTML5 & CSS3", "JavaScript / TypeScript", "React.js", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Back-end",
    skills: ["PHP / Symfony", "C# / ASP.NET Core", "Java / Spring Boot, Spring MVC", "REST APIs", "Authentication"],
  },
  {
    title: "Base de données",
    skills: ["MySQL", "PostgreSQL", "Oracle Database"],
  },
  {
    title: "Outils",
    skills: ["Git / GitHub", "Docker", "VS Code", "Postman", "Figma", "Linux"],
  },
];

const knownSkillCategories = [
  {
    title: "Front-end",
    skills: ["Angular", "Vue.js", "Responsive Design"],
  },
  {
    title: "Back-end",
    skills: [ "PHP / Laravel","Python", "Node.js"],
  },
  {
    title: "Base de données",
    skills: ["MongoDB", "SQL Server"],
  },
  {
    title: "Outils",
    skills: ["Adobe XD","Photoshop"],
  },
];


const SkillsSection = () => {
  const [currentSlide, setCurrentSlide] = useState("maitrise"); // maitrise | deja

  const toggleSlide = (direction) => {
    if (direction === "next" || direction === "right") {
      setCurrentSlide((prev) => (prev === "maitrise" ? "deja" : "maitrise"));
    } else {
      setCurrentSlide((prev) => (prev === "maitrise" ? "deja" : "maitrise"));
    }
  };

  const categories = currentSlide === "maitrise" ? skillCategories : knownSkillCategories;

  return (
    <section id="competences" className="py-32 bg-card relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="flex items-center gap-4 mb-16">
            <span className="text-sm text-muted-foreground tracking-widest uppercase">02</span>
            <span className="w-12 h-[1px] bg-border" />
            <span className="text-sm text-muted-foreground tracking-widest uppercase">Compétences</span>
          </div>

          <div className="mb-4">
            <h2 className="font-display text-4xl md:text-5xl font-medium leading-tight max-w-3xl">
              Outils & technologies <span className="italic text-primary">{currentSlide === "maitrise" ? "utilisés au quotidien" : "découverts"}</span>
            </h2>
          </div>

          {/* Slide Buttons améliorés */}
          <div className="flex justify-end gap-6 mb-6">
            {/* Bouton gauche */}
            <button
              onClick={() => toggleSlide("left")}
              className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 text-primary shadow-lg hover:scale-110 hover:shadow-xl transition-transform duration-300"
              aria-label="Précédent"
            >
              {/* Flèche plus stylée */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Bouton droit */}
            <button
              onClick={() => toggleSlide("right")}
              className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 text-primary shadow-lg hover:scale-110 hover:shadow-xl transition-transform duration-300"
              aria-label="Suivant"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>


          {/* Skills Grid with animation */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -50, opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {categories.map((category, catIndex) => (
                <div key={category.title} className="group">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-xs text-primary font-medium">0{catIndex + 1}</span>
                    <h3 className="font-display text-xl font-medium">{category.title}</h3>
                  </div>
                  <ul className="space-y-3">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="text-muted-foreground hover:text-foreground transition-colors duration-300 flex items-center gap-2"
                      >
                        <span className="w-1 h-1 rounded-full bg-primary/50" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
export default SkillsSection;
