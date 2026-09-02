import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { Platform } from "@/components/sections/Platform";
import { Engagement } from "@/components/sections/Engagement";
import { CohortBanner } from "@/components/sections/CohortBanner";
import { ProgramStructure } from "@/components/sections/ProgramStructure";
import { Themes } from "@/components/sections/Themes";
import { Objectives } from "@/components/sections/Objectives";
import { TargetAudience } from "@/components/sections/TargetAudience";
import { Faculty } from "@/components/sections/Faculty";
import { About } from "@/components/sections/About";
import { ApplyCta } from "@/components/sections/ApplyCta";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="overflow-hidden">
        <Hero />
        <TrustedBy />
        <Platform />
        <Engagement />
        <CohortBanner />
        <ProgramStructure />
        <Themes />
        <Objectives />
        <TargetAudience />
        <Faculty />
        <About />
        <ApplyCta />
      </main>
      <Footer />
    </>
  );
}
