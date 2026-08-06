import { proofBar } from "@/data/stats";
import { Section } from "@/components/ui/layout";
import { StatCounter } from "@/components/ui/StatCounter";
import { Reveal } from "@/components/ui/reveal";

/**
 * Blueprint §1 block 2 - the proof bar. Four blocks in a row on desktop,
 * 2×2 on mobile. Big figure above, one short label below. Counters arm the
 * tally as they roll (the site's signature); no cards, just figures on paper
 * separated by hairlines.
 */
export function ProofBar() {
  return (
    <Section aria-label="Proof" className="border-b border-hairline py-14 sm:py-16">
      <dl className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
        {proofBar.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.06}>
            <div className="border-l border-hairline pl-5 sm:pl-6">
              <StatCounter stat={stat} />
            </div>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
