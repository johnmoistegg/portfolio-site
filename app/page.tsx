import ProfileHeader from "./components/profile-header";
import LandingProfile from "./components/landing-profile";
import AboutProfile from "./components/about-profile";
import SkillsProfile from "./components/skills-profile";
import ExperienceProfile from "./components/experience-profile";
import ProjectProfile from "./components/project-profile";
import CertificationsProfile from "./components/certifications-profile";
import ContactProfile from "./components/contact-profile";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-white font-sans">
      <ProfileHeader />
      <div className="container mx-auto px-4">
        <section id="home" className="scroll-mt-20">
          <LandingProfile />
        </section>
        <section id="about" className="scroll-mt-20">
          <AboutProfile />
        </section>
        <section id="skills" className="scroll-mt-20">
          <SkillsProfile />
        </section>
        <section id="experience" className="scroll-mt-20">
          <ExperienceProfile />
        </section>
        <section id="projects" className="scroll-mt-20">
          <ProjectProfile />
        </section>
        <section id="certifications" className="scroll-mt-20">
          <CertificationsProfile />
        </section>
      </div>
      <section id="contact" className="scroll-mt-20">
        <ContactProfile />
      </section>
    </div>
  );
}
