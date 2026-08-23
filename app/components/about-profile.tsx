export default function AboutProfile() {
  return (
    <section className="py-8 md:py-12 flex flex-col items-center text-center px-4">
      <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">About Me</h2>
      <div className="bg-white border border-slate-200 rounded-2xl shadow-md p-5 md:p-8 max-w-3xl w-full">
        <p className="text-sm md:text-base text-slate-600 leading-relaxed text-justify">
          I'm a Bachelor of Science in Information Technology graduate from the University of Camarines Norte with hands-on experience in software development, IT technical support, and system maintenance. My experience includes developing web applications, working with databases, troubleshooting hardware and software issues, supporting network and printer-related concerns, and maintaining IT systems and equipment.
        </p>
        <p className="text-sm md:text-base text-slate-600 leading-relaxed mt-4 text-justify">
          These experiences have strengthened my analytical, problem-solving, communication, and technical skills while teaching me to approach challenges with accuracy and reliability. I am a detail-oriented and adaptable IT professional who is eager to continuously learn, contribute meaningful solutions, and grow in a professional environment.
        </p>
      </div>
    </section>
  );
}
