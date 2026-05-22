import HeroSection from "../components/HeroSection";
import ProblemSection from "../components/ProblemSection";
import SolutionSection from "../components/SolutionSection";
import ArchitectureSection from "../components/ArchitectureSection.jsx";
import WorkflowSection from "../components/WorkflowSection";
import TechStackSection from "../components/TechStackSection";
import CTASection from "../components/CTASection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <ArchitectureSection />
      <WorkflowSection />
      <TechStackSection />
      <CTASection />
    </main>
  )
}
