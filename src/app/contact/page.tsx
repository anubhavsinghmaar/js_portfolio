import type { Metadata } from "next";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/sections/Footer";
import { ContactBlock } from "@/components/sections/ContactBlock";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Open to production and content leadership roles. Email, phone, LinkedIn, and resume for Jahanvi Sharma.",
  alternates: { canonical: "/contact" },
};

// Blueprint §9 - single screen. One line, then the details. No form.
export default function ContactPage() {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none pt-16">
        <ContactBlock standalone />
      </main>
      <Footer />
    </>
  );
}
