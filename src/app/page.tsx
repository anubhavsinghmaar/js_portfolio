import { SiteIntro } from "@/components/site/SiteIntro";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Impact } from "@/components/sections/Impact";
import { Capabilities } from "@/components/sections/Capabilities";
import { Experience } from "@/components/sections/Experience";
import { Brands } from "@/components/sections/Brands";
import { Tools } from "@/components/sections/Tools";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <SiteIntro />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <SelectedWork />
        <Impact />
        <Capabilities />
        <Experience />
        <Brands />
        <Tools />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
