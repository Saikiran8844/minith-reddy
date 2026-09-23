import { positioning, profile } from "@/lib/content";
import Plate from "../ui/Plate";

export default function Intro() {
  const tags = profile.tagline.split(" • ");
  return (
    <section id="intro" className="relative z-10 bg-bone text-ink" aria-label="Positioning">
      <div className="px-gutter pb-20 pt-24 sm:pt-36 lg:pb-32">
        <div className="mb-10 flex items-center gap-4 sm:mb-16">
          <span className="eyebrow">(01) — Positioning</span>
          <span data-reveal="rule" className="rule flex-1" />
        </div>

        <p
          data-reveal="scrub-words"
          className="display max-w-[16ch] text-[13vw] normal-case sm:text-[9vw] lg:text-[7.4vw]"
          style={{ textTransform: "none", lineHeight: 0.92 }}
        >
          I connect brands with the right <span className="serif font-normal italic text-flare">creators,</span> audiences and
          opportunities.
        </p>

        <div className="mt-16 grid grid-cols-1 gap-12 sm:mt-24 md:grid-cols-12">
          {/* Clip-reveal visual with parallax inner */}
          <div className="relative md:col-span-5 lg:col-span-4">
            <div data-reveal="clip" className="relative aspect-[4/5] overflow-hidden text-[2.4vw] md:text-[1.2vw]">
              <div className="h-[118%] w-full" data-parallax="-0.08">
                <Plate variant="grid" />
              </div>
            </div>
            <p className="eyebrow mt-3 text-muted">Concept visual — content planning grid</p>
          </div>

          <div className="md:col-span-7 md:pl-[4vw] lg:col-span-7 lg:col-start-6">
            <p data-reveal="lines" className="text-xl leading-snug sm:text-2xl lg:text-[1.9vw] lg:leading-[1.25]">
              {positioning.body}
            </p>

            <ul className="mt-14 grid grid-cols-1 sm:grid-cols-2">
              {positioning.pillars.map((p, i) => (
                <li key={p} className="group relative border-t border-ink/15 py-5" data-reveal="rise" data-delay={i * 0.05}>
                  <div className="flex items-baseline gap-4">
                    <span className="text-xs tabular-nums text-muted">0{i + 1}</span>
                    <span className="text-lg transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-2 sm:text-xl">
                      {p}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Marquee — resume tagline, doubles as the bridge into the dark experience section */}
      <div className="overflow-hidden border-y border-ink/15 py-5" aria-hidden="true">
        <div className="marquee-track flex w-max whitespace-nowrap">
          {[0, 1].map((k) => (
            <div key={k} className="flex">
              {[...tags, ...tags].map((t, i) => (
                <span key={`${k}-${i}`} className="display flex items-center px-6 text-[9vw] sm:text-[6vw]">
                  {t}
                  <span aria-hidden="true" className="ml-12 inline-block h-[0.2em] w-[0.2em] rounded-full bg-flare" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
