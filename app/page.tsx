import ProfileHeader from "./components/profile-header";
import LandingProfile from "./components/landing-profile";
import AboutProfile from "./components/about-profile";
import SkillsProfile from "./components/skills-profile";
import ExperienceProfile from "./components/experience-profile";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-white font-sans">
      <ProfileHeader />
      <div className="container mx-auto px-4">
        <LandingProfile />
        <AboutProfile />
        <SkillsProfile />
        <ExperienceProfile />
      </div>
    </div>
  );
}
