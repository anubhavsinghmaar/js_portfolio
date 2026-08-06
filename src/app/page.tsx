import { SiteIntro } from "@/components/site/SiteIntro";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/sections/Hero";
import { ProofBar } from "@/components/sections/ProofBar";
import { TwoDoors } from "@/components/sections/TwoDoors";
import { ToolsTeaser } from "@/components/sections/ToolsTeaser";
import { AboutStrip } from "@/components/sections/AboutStrip";
import { ContactBlock } from "@/components/sections/ContactBlock";
import { Footer } from "@/components/sections/Footer";

// Home block order: hero → proof bar → the two doors → tools teaser →
// about strip → contact. (The featured-work stack was removed at Jahanvi's
// request; the two doors carry visitors into the work.)
export default function Home() {
  return (
    <>
      <SiteIntro />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <ProofBar />
        <TwoDoors />
        <ToolsTeaser />
        <AboutStrip />
        <ContactBlock />
      </main>
      <Footer />
    </>
  );
}
