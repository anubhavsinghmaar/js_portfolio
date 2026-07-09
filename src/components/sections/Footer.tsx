// Footer — EDL-style end credits over a closing background reel that bookends
// the hero. JetBrains Mono slate-label keys paired with ink values, anchored at
// the bottom of a cinematic band, with a back-to-top return. The reel is a lazy
// client island (FooterReel); the rest is static. Content from src/data/site.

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
  // LinkedIn URL not yet supplied — surfaced as a TODO, never a fabricated link.
  { key: "LinkedIn", value: site.linkedin ?? "{TODO}", href: site.linkedin ?? undefined },
  { key: "Based In", value: site.location },
  { key: "Designed & Built", value: "2026" },
];

export function Footer() {
  return (
    <footer
      role="contentinfo"
      aria-label="Site credits"
      className="relative flex min-h-[clamp(440px,68vh,760px)] flex-col justify-end overflow-hidden border-t border-hairline"
    >
      <FooterReel {...FOOTER_REEL} />

      <div className="safe-x relative z-10 pb-12 pt-24">
        <h2 className="sr-only">Credits</h2>

        <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {credits.map(({ key, value, href }) => (
            <div key={key} className="flex flex-col gap-1.5">
              <span className="slate-label">{key}</span>
              {href ? (
                <a
                  href={href}
                  className="font-mono text-sm text-ink transition-colors duration-100 hover:text-ink-muted"
                >
                  {value}
                </a>
              ) : (
                <span className="font-mono text-sm text-ink">{value}</span>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-between border-t border-hairline/70 pt-6">
          <span className="slate-label">{site.roleLine}</span>
          <a
            href="#top"
            className="font-mono text-sm text-ink-muted transition-colors duration-100 hover:text-ink"
          >
            ↑ Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
