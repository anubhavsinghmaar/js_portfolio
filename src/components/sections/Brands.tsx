// Section 9.6 — Brands & clients. Two opposing mono marquee rows of styled
// wordmarks (logos are TODO assets), with bg-bg edge-fade masks for a premium,
// full-bleed feel. Server component — MarqueeRow owns the client/motion concerns.
// TODO: brand logo SVGs — render styled names until supplied.

import { brands } from "@/data/brands";
import { Section, Eyebrow } from "@/components/ui/layout";
import { MarqueeRow } from "@/components/ui/MarqueeRow";

export function Brands() {
  const mid = Math.ceil(brands.length / 2);
  const rowTop = brands.slice(0, mid).map((b) => b.name);
  const rowBottom = brands.slice(mid).map((b) => b.name);

  return (
    <Section id="brands" className="py-20 sm:py-24" aria-label="Brands and clients">
      <Eyebrow index="—" className="mb-10">
        Brands &amp; clients
      </Eyebrow>

      <div className="relative">
        {/* Edge-fade masks: bg-bg gradient overlays at the safe-x bounds. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg to-transparent sm:w-28"
        />

        <div className="flex flex-col gap-5 font-mono text-ink-muted">
          <MarqueeRow
            items={rowTop}
            speedSeconds={48}
            separator="·"
            className="text-[clamp(1.1rem,2.4vw,1.75rem)]"
          />
          <MarqueeRow
            items={rowBottom}
            speedSeconds={56}
            reverse
            separator="·"
            className="text-[clamp(1.1rem,2.4vw,1.75rem)]"
          />
        </div>
      </div>
    </Section>
  );
}
