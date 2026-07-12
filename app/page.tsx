import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { LeadershipDashboard } from "@/components/leadership-dashboard";
import { CareerJourney } from "@/components/career-journey";
import { LeadershipExperience } from "@/components/leadership-experience";
import { BusinessImpact } from "@/components/business-impact";
import { AiInnovation } from "@/components/ai-innovation";
import { Skills } from "@/components/skills";
import { Education } from "@/components/education";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <LeadershipDashboard />
        <CareerJourney />
        <LeadershipExperience />
        <BusinessImpact />
        <AiInnovation />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
