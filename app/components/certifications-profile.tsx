import Image from "next/image";

export default function CertificationsProfile() {
  const certifications = [
    {
      title: "Claude Academy Badge",
      issuer: "Anthropic",
      date: "January 2027",
      credentialId: "bf8212ef-6558-4ea6-9102-5aa3b19c1227",
      link: "https://academy.claude.com/badges/bf8212ef-6558-4ea6-9102-5aa3b19c1227",
    },
    {
      title: "Google AI Essentials",
      issuer: "Google",
      date: "December 2024",
      credentialId: "fd76e07d58a10e565305e2e4d2fe480d",
      link: "https://coursera.org/share/fd76e07d58a10e565305e2e4d2fe480d",
    },
    {
      title: "Foundations: Data, Data, Everywhere",
      issuer: "Google",
      date: "July 2025",
      credentialId: "f39de8f16b1170278ff72d0a901f0ecc",
      link: "https://coursera.org/share/f39de8f16b1170278ff72d0a901f0ecc",
    },
    {
      title: "Prepare Data for Exploration",
      issuer: "Google",
      date: "July 2025",
      credentialId: "07c99b0d7385bec77490e5a43c58c22c",
      link: "https://coursera.org/share/07c99b0d7385bec77490e5a43c58c22c",
    },
    {
      title: "Data Analysis with R Programming",
      issuer: "Google",
      date: "July 2025",
      credentialId: "e71c64700ffcd8b84c62c05474db763",
      link: "https://coursera.org/share/e71c64700ffcd8b84c62c05474db763",
    },
    {
      title: "Process Data from Dirty to Clean",
      issuer: "Google",
      date: "July 2025",
      credentialId: "07469ccfd1489ac0fe8ffaa2021d66cf",
      link: "https://coursera.org/share/07469ccfd1489ac0fe8ffaa2021d66cf",
    },
    {
      title: "Ask Questions to Make Data-Driven Decisions",
      issuer: "Google",
      date: "July 2025",
      credentialId: "924807b409d0f181da84a1e47b0fb8f7",
      link: "https://coursera.org/share/924807b409d0f181da84a1e47b0fb8f7",
    },
    {
      title: "Share Data Through the Art of Visualization",
      issuer: "Google",
      date: "July 2025",
      credentialId: "ef6e8b04e8c219a81bbcb8147da8d8f9",
      link: "https://coursera.org/share/ef6e8b04e8c219a81bbcb8147da8d8f9",
    },
    {
      title: "Analyze Data to Answer Questions",
      issuer: "Google",
      date: "July 2025",
      credentialId: "344d02927c20ca4922b75e9ab9770eea",
      link: "https://coursera.org/share/344d02927c20ca4922b75e9ab9770eea",
    },
    {
      title: "Google Data Analytics Capstone: Complete a Case Study",
      issuer: "Google",
      date: "July 2025",
      credentialId: "9907875e2c0e06aa9cef14b74ce4b7e6",
      link: "https://coursera.org/share/9907875e2c0e06aa9cef14b74ce4b7e6",
    },
    {
      title: "Bicol IT Student Congress",
      issuer: "Digital Horizons: Navigating the Future of Technology",
      date: "April 25, 2024",
      location: "University of Camarines Norte",
    },
    {
      title: "MSME'S Digital Potential",
      issuer: "A comprehensive masterclass in online marketing by DTI",
      date: "June 19, 2024",
      location: "University of Camarines Norte",
    },
    {
      title: "Social Media Bots with Python",
      issuer: "Udemy",
      date: "",
      credentialId: "UC-0b73e809-2043-492c-bf4e-d26a7dc67d28",
      link: "https://www.udemy.com/certificate/UC-0b73e809-2043-492c-bf4e-d26a7dc67d28/",
    },
  ];

  const GoogleLogo = () => (
    <svg className="w-6 h-6 mb-2 mx-auto" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    </svg>
  );

  const UdemyLogo = () => (
    <svg className="w-8 h-8 mb-2 mx-auto" viewBox="0 0 24 24" fill="none">
      <path d="M6 4l6 4 6-4v12l-6 4-6-4V4z" fill="#A435F0"/>
      <path d="M10 8l2 1.5L14 8" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );

  const ClaudeLogo = () => (
    <svg className="w-6 h-6 mb-2 mx-auto" viewBox="0 0 24 24" fill="#D97757">
      <path d="M12 0L14.4 8.4L22.8 10.8L14.4 13.2L12 21.6L9.6 13.2L1.2 10.8L9.6 8.4L12 0Z" />
    </svg>
  );

  return (
    <section className="py-8 md:py-12 flex flex-col items-center text-center px-4">
      <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Certifications & Seminars</h2>
      <div className="bg-white border border-slate-200 rounded-2xl shadow-md p-5 md:p-8 max-w-3xl w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {certifications.map((cert, index) => (
            <div key={index} className="text-left bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col">
              {cert.issuer === "Google" && <GoogleLogo />}
              {cert.issuer === "Udemy" && <UdemyLogo />}
              {cert.issuer === "Anthropic" && (
                <Image src="/claude-symbol.png" alt="Claude" width={32} height={32} className="mx-auto mb-2" />
              )}
              {cert.location === "University of Camarines Norte" && (
                <Image src="/ucn_logo.png" alt="UCN" width={32} height={32} className="mx-auto mb-2" />
              )}
              <h3 className="text-lg font-semibold text-slate-800">{cert.title}</h3>
              <p className="text-sm text-slate-500">{cert.issuer}</p>
              <p className="text-sm text-slate-400">{cert.date}</p>
              {cert.location && <p className="text-sm text-slate-400">{cert.location}</p>}
              {cert.credentialId && (
                <>
                  <p className="text-sm text-slate-400 break-all flex-grow">Credential ID: {cert.credentialId}</p>
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 mx-auto px-4 py-2 bg-blue-100 text-blue-700 text-sm font-medium rounded-full hover:bg-blue-200 transition-colors"
                  >
                    View Certificate
                  </a>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
