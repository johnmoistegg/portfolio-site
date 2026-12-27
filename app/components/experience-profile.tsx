export default function ExperienceProfile() {
  const experiences = [
    {
      role: "IT & System Security Admin",
      company: "Digital Minds BPO Services, Inc.",
      period: "September 2026 - November 2026",
      description: [
        "Troubleshoot hardware, software, and workstation issues to restore functionality and minimize disruptions to daily production operations.",
        "Diagnose network connectivity and browser-based application issues, including headset and microphone problems, to help maintain reliable communication and workflow continuity.",
        "Provide technical assistance to employees and support system administration and security-related tasks to promote reliable and secure IT operations.",
      ],
      tools: ["Windows 11", "Hardware Troubleshooting", "Network Troubleshooting", "IT Support", "System Security"],
    },
    {
      role: "Software & Web Developer",
      company: "Filzof Innovations",
      period: "August 2025 - November 2025",
      description: [
        "Developed backend services with Laravel and PHP",
        "Designed and managed databases using MySQL and contributed to the development of an ERP system.",
        "Built frontend interfaces using React, Next.js, Tailwind CSS, and TypeScript.",
      ],
      tools: ["Laravel", "PHP", "MySQL", "React", "Next.js", "Tailwind CSS", "TypeScript"],
    },
    {
      role: "Technical IT Support Intern",
      company: "Camarines Norte Provincial Hospital - IT MIS Department",
      period: "February 2025 - May 2025",
      description: [
        "Provided technical support by resolving computer hardware, software, printer, and network issues.",
        "Assisted hospital staff with configuration, and system updates to ensure optimal system performance.",
        "Performed routine maintenance and troubleshooting of IT equipment to support daily operations.",
        "Responded to and resolved basic IT-related concerns, helping maintain efficient workflow and reliable data management across departments.",
      ],
      tools: ["Windows", "Active Directory", "Network Troubleshooting", "Printer Configuration", "Hardware Repair"],
    },
    {
      role: "Music Producer",
      company: "Self-Employed | Freelance",
      period: "January 2021 - Present",
      description: [
        "Produced original music tracks for artists and independent projects across various genres.",
        "Performed audio mixing and mastering to achieve professional-quality sound.",
        "Collaborated with artists to develop unique musical styles and bring creative concepts to life.",
        "Managed the music production process from composition and arrangement to final audio delivery",
      ],
      tools: ["FL Studio", "Reaper", "Logic Pro", "Recording Plugins"],
    },
  ];

  return (
    <section className="py-8 md:py-12 flex flex-col items-center text-center px-4">
      <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Professional Experience</h2>
      <div className="bg-white border border-slate-200 rounded-2xl shadow-md p-5 md:p-8 max-w-3xl w-full">
        <div className="flex flex-col gap-6">
          {experiences.map((exp, index) => (
            <div key={index} className="text-left border-b border-slate-100 pb-4 last:border-0 last:pb-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-800">{exp.role}</h3>
                  <p className="text-sm text-slate-500">{exp.company}</p>
                  <p className="text-sm text-slate-400">{exp.period}</p>
                  <ul className="mt-3 space-y-1">
                    {exp.description.map((item, i) => (
                      <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                        <span className="text-slate-400 mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-700 mb-2">Tools & Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1 bg-slate-200 text-slate-700 text-sm font-medium rounded-full"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
