const skillCategories = [
  {
    title: "Front-end",
    skills: ["HTML5 & CSS3", "JavaScript / TypeScript", "React.js", "Vue.js", "Tailwind CSS", "Responsive Design"],
  },
  {
    title: "Back-end",
    skills: ["PHP / Laravel", "Node.js / Express", "Java / Spring", "REST APIs", "GraphQL", "Authentication"],
  },
  {
    title: "Base de données",
    skills: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Prisma ORM"],
  },
  {
    title: "Outils",
    skills: ["Git / GitHub", "Docker", "VS Code", "Postman", "Figma", "Linux"],
  },
];

const SkillsSection = () => {
  return (
    <section id="competences" className="py-32 bg-card relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="flex items-center gap-4 mb-16">
            <span className="text-sm text-muted-foreground tracking-widest uppercase">02</span>
            <span className="w-12 h-[1px] bg-border" />
            <span className="text-sm text-muted-foreground tracking-widest uppercase">Compétences</span>
          </div>

          <div className="mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-medium leading-tight max-w-2xl">
              Technologies que je <span className="italic text-primary">maîtrise</span>
            </h2>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skillCategories.map((category, catIndex) => (
              <div
                key={category.title}
                className="group"
              >
                {/* Category Title */}
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-xs text-primary font-medium">0{catIndex + 1}</span>
                  <h3 className="font-display text-xl font-medium">
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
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
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
