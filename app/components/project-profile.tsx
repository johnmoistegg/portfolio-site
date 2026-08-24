import Image from "next/image";

export default function ProjectProfile() {
  const projects = [
    {
      title: "OSSD Website",
      subtitle: "Office of Student Services Department Website",
      description: "A web-based system developed to streamline student services through three core features: Complaint Management, Accreditation Management, and Student Scholar Management, providing organized records, efficient processing, and improved administrative workflows.",
      logo: "/ucn_logo.png",
      languages: ["HTML", "CSS", "JavaScript", "Bootstrap", "PHP", "MySQL"],
    },
    {
      title: "MAO AIMS",
      subtitle: "Municipal Agriculture Office Inventory Management System",
      description: "An inventory management system developed for the Municipal Agriculture Office of San Vicente, Camarines Norte, designed to track and manage agricultural stocks distributed to local farmers and residents while improving inventory monitoring and record management.",
      logo: "/mao-logo.png",
      languages: ["Flutter", "Dart"],
    },
  ];

  return (
    <section className="py-8 md:py-12 flex flex-col items-center text-center px-4">
      <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Featured Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl w-full">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white border border-slate-200 rounded-2xl shadow-md p-5 flex flex-col"
          >
            <Image
              src={project.logo}
              alt={project.title}
              width={60}
              height={60}
              className="object-contain mb-3 mx-auto"
            />
            <h3 className="text-lg font-semibold text-slate-800 text-center">{project.title}</h3>
            <p className="text-sm text-slate-500 text-center mt-1">{project.subtitle}</p>
            <p className="text-sm text-slate-600 text-justify mt-3">{project.description}</p>
            <div className="flex flex-wrap gap-2 mt-4 justify-center">
              {project.languages.map((lang) => (
                <span
                  key={lang}
                  className="px-3 py-1 bg-slate-200 text-slate-700 text-sm font-medium rounded-full"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
