import { SiteIntro } from "@/components/site/SiteIntro";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/sections/Hero";
import { ProofBar } from "@/components/sections/ProofBar";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { TwoDoors } from "@/components/sections/TwoDoors";
import { ToolsTeaser } from "@/components/sections/ToolsTeaser";
import { AboutStrip } from "@/components/sections/AboutStrip";
import { ContactBlock } from "@/components/sections/ContactBlock";
import { Footer } from "@/components/sections/Footer";

// Blueprint §1 — home block order: hero → proof bar → featured work →
// the two doors → tools teaser → about strip → contact.
export default function Home() {
  return (
    <>
      <SiteIntro />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <ProofBar />
        <FeaturedWork />
        <TwoDoors />
        <ToolsTeaser />
        <AboutStrip />
        <ContactBlock />
      </main>
      <Footer />
    </>
  );
}
