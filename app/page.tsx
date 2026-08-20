import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { TargetAudience } from "@/components/sections/TargetAudience";
import { ProgramStructure } from "@/components/sections/ProgramStructure";
import { Objectives } from "@/components/sections/Objectives";
import { Themes } from "@/components/sections/Themes";
import { Faculty } from "@/components/sections/Faculty";
import { ApplyForm } from "@/components/sections/ApplyForm";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <TargetAudience />
        <ProgramStructure />
        <Objectives />
        <Themes />
        <Faculty />
        <ApplyForm />
      </main>
      <Footer />
    </>
  );
}
