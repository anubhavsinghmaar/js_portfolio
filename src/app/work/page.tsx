import type { Metadata } from "next";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/sections/Footer";
import { Eyebrow } from "@/components/ui/layout";
import { WorkTabs } from "@/components/work/WorkTabs";

export const metadata: Metadata = {
  title: "Work",
  description:
    "One project library, two doors — browse Jahanvi Sharma's work by client or by craft: branded IPs, podcasts, campaign films, and creator programmes.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <header className="safe-x pb-10 pt-28 sm:pt-36">
          <Eyebrow>One library, two doors</Eyebrow>
          <h1 className="font-display mt-5 max-w-[16ch] text-[clamp(2.25rem,5vw,4.5rem)] leading-[0.98]">
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="rise-on-load">The work</span>
            </span>
          </h1>
        </header>

        <div className="safe-x pb-24">
          <WorkTabs />
        </div>
      </main>
      <Footer />
    </>
  );
}
