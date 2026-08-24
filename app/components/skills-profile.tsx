export default function SkillsProfile() {
  const frontendSkills = ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS", "Typescript", "Flutter", "Dart", "Bootstrap"];
  const backendSkills = ["Node.js", "Java", "Python", "PHP", "REST APIs", "Laravel", "R Programming"];
  const databaseSkills = ["MySQL", "PostgreSQL", "MongoDB", "Firebase"];
  const aiSkills = ["TensorFlow", "OpenAI API", "Pandas", "Computer Vision"];
  const noCodeSkills = ["Google Sites", "Webflow", "Figma", "Shopify", "WordPress"];
  const devToolsSkills = ["Git", "VS Code", "XAMPP", "Postman", "Github", "Pycharm"];

  const renderBadges = (skills: string[]) => (
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span
          key={skill}
          className="px-3 py-1 bg-slate-200 text-slate-700 text-sm font-medium rounded-full"
        >
          {skill}
        </span>
      ))}
    </div>
  );

  const skillCategories = [
    { title: "Frontend", skills: frontendSkills },
    { title: "Backend", skills: backendSkills },
    { title: "Database", skills: databaseSkills },
    { title: "AI and Machine Learning", skills: aiSkills },
    { title: "No Code Visual Builder", skills: noCodeSkills },
    { title: "Developer Tools", skills: devToolsSkills },
  ];

  return (
    <section className="py-8 md:py-12 flex flex-col items-center text-center px-4">
      <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Tech Stack</h2>
        <div className="bg-white border border-slate-200 rounded-2xl shadow-md p-5 md:p-8 max-w-3xl w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {skillCategories.map((category) => (
            <div key={category.title}>
              <h3 className="text-lg font-semibold text-slate-800 mb-3 text-left">{category.title}</h3>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                {renderBadges(category.skills)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
