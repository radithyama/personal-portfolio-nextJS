import Hero from "@/components/sections/hero";
import SecurityProjects from "@/components/sections/security-projects";
import SambungShowcase from "@/components/sections/sambung-showcase";
import About from "@/components/sections/about";
import Experience from "@/components/sections/experience";
import Projects from "@/components/sections/projects";
import Featured from "@/components/sections/featured";
import UldpulseWalkthrough from "@/components/sections/uldpulse-walkthrough";
import MomentsLoader from "@/components/moments-loader";

export default function Home() {
  return (
    <>
      <Hero />
      <SecurityProjects />
      <SambungShowcase />
      <About />
      <Experience />
      <UldpulseWalkthrough />
      <Projects />
      <Featured />
      <MomentsLoader />
    </>
  );
}
