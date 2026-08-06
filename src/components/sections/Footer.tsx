// Footer — EDL-style end credits over a closing background reel that bookends
// the hero (the page's two filmic bands). Because the credits sit on real
// footage behind a dark scrim, text in this band uses --on-footage, not the
// page ink. The reel is a lazy client island (FooterReel); the rest is static.

import Link from "next/link";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";
import { FooterReel } from "@/components/site/FooterReel";

const FOOTER_REEL = {
  mp4: asset("/media/footer-reel.mp4"),
  webm: asset("/media/footer-reel.webm"),
  poster: asset("/media/footer-reel-poster.jpg"),
};

type Credit = {
  key: string;
  value: string;
  href?: string;
};

const credits: Credit[] = [
  { key: "Production Head", value: site.name },
  { key: "Email", value: site.email, href: site.emailHref },
  {
    key: "LinkedIn",
    value: "jahanvi-sharma",
    href: site.linkedin ?? undefined,
  },
  { key: "Based In", value: site.location },
  { key: "Designed & Built", value: "2026" },
];

export function Footer() {
  return (
    <footer
      role="contentinfo"
      aria-label="Site credits"
      className="relative flex min-h-[clamp(440px,64vh,720px)] flex-col justify-end overflow-hidden border-t border-hairline"
      style={{ color: "var(--on-footage)" }}
    >
      <FooterReel {...FOOTER_REEL} />

      <div className="safe-x relative z-10 pb-12 pt-24">
        <h2 className="sr-only">Credits</h2>

        {/* site nav, film-credits cadence */}
        <nav aria-label="Footer" className="mb-10 flex flex-wrap gap-x-8 gap-y-3">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="slate-label -my-2 inline-flex min-h-[44px] items-center py-2 transition-opacity hover:opacity-70"
              style={{ color: "var(--on-footage)" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {credits.map(({ key, value, href }) => (
            <div key={key} className="flex flex-col gap-1.5">
              <span
                className="slate-label"
                style={{ color: "color-mix(in oklab, var(--on-footage) 70%, transparent)" }}
              >
                {key}
              </span>
              {href ? (
                <a
                  href={href}
                  className="font-mono text-sm transition-opacity duration-100 hover:opacity-70"
                  {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {value}
                </a>
              ) : (
                <span className="font-mono text-sm">{value}</span>
              )}
            </div>
          ))}
        </div>

        <div
          className="mt-12 flex items-center justify-between border-t pt-6"
          style={{ borderColor: "color-mix(in oklab, var(--on-footage) 25%, transparent)" }}
        >
          <span
            className="slate-label"
            style={{ color: "color-mix(in oklab, var(--on-footage) 70%, transparent)" }}
          >
            {site.roleLine}
          </span>
          <a
            href="#top"
            className="font-mono text-sm transition-opacity duration-100 hover:opacity-70"
          >
            ↑ Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
