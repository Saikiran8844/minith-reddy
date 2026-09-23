"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/motion";
import { reach, brands } from "@/lib/content";

export default function Reach() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const counters = q("[data-count-to]") as HTMLElement[];
      if (prefersReducedMotion()) return;

      counters.forEach((el) => {
        const to = Number(el.dataset.countTo);
        const obj = { v: 0 };
        el.textContent = "0";
        gsap.to(obj, {
          v: to,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          onUpdate: () => (el.textContent = Math.round(obj.v).toLocaleString("en-IN")),
        });
      });

      // Each stat cell wipes in from the left, one after another
      gsap.fromTo(
        q("[data-stat]"),
        { clipPath: "inset(0% 100% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.3,
          stagger: 0.14,
          ease: "expo.inOut",
          scrollTrigger: { trigger: q("[data-stats]")[0], start: "top 80%", once: true },
        }
      );

      // Brand marks rise with a slight rotation settle
      gsap.from(q("[data-brand]"), {
        yPercent: 60,
        rotate: 4,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: "expo.out",
        scrollTrigger: { trigger: q("[data-brands]")[0], start: "top 85%", once: true },
      });
    },
    { scope: root }
  );

  return (
    <section id="reach" ref={root} className="relative z-10 bg-ink text-bone" aria-label="Reach and brands">
      <div className="px-gutter pb-20 pt-24 sm:pt-32 lg:pb-28">
        <div className="mb-12 flex items-center gap-4 text-bone/70">
          <span className="eyebrow">In numbers</span>
          <span data-reveal="rule" className="rule flex-1" />
          <span className="eyebrow hidden sm:inline">South India · Instagram · Facebook</span>
        </div>

        <h2 data-reveal="lines" className="display max-w-[14ch] text-[13vw] lg:text-[7vw]">
          {reach.headline}
        </h2>

        <div data-stats className="mt-14 grid grid-cols-1 gap-px bg-bone/10 md:grid-cols-3 lg:mt-20">
          {reach.stats.map((s, i) => (
            <div key={s.label} data-stat className="flex min-h-[15rem] flex-col justify-between bg-ink p-6 lg:min-h-[20rem] lg:p-8">
              <span className="text-xs tabular-nums text-bone/40">0{i + 1}</span>
              <div>
                <p className={`display leading-[0.85] ${i === 0 ? "text-flare" : "text-bone"} text-[18vw] md:text-[8vw] lg:text-[7vw]`}>
                  {s.value ? (
                    <>
                      <span data-count-to={s.value}>{s.value.toLocaleString("en-IN")}</span>
                      {s.suffix}
                    </>
                  ) : (
                    <span className={i === 1 ? "serif font-normal normal-case italic" : ""}>{s.display}</span>
                  )}
                </p>
                <p className="mt-4 max-w-xs text-bone/65">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Brands */}
        <div data-brands className="mt-20 lg:mt-28">
          <p className="eyebrow text-bone/50">Brands I&apos;ve worked with</p>
          <ul className="mt-6 grid grid-cols-1 border-t border-bone/10 sm:grid-cols-3">
            {brands.map((b) => (
              <li
                key={b.name}
                className="group relative overflow-hidden border-b border-bone/10 sm:border-b-0 sm:border-r sm:last:border-r-0"
                data-cursor="view"
                data-cursor-label={b.name}
              >
                <div data-brand className="flex items-center gap-5 px-1 py-8 sm:px-6 lg:py-12">
                  {b.logo ? (
                    <Image
                      src={b.logo}
                      alt={`${b.name} logo`}
                      width={b.logoW}
                      height={b.logoH}
                      className="h-12 w-auto transition-transform duration-700 ease-[var(--ease-expo)] group-hover:-rotate-6 group-hover:scale-110 lg:h-16"
                    />
                  ) : (
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-bone/40 font-serif text-2xl italic transition-transform duration-700 ease-[var(--ease-expo)] group-hover:-rotate-6 group-hover:scale-110 lg:h-16 lg:w-16 lg:text-3xl">
                      U
                    </span>
                  )}
                  <div>
                    <p className="display display-wide text-3xl lg:text-4xl">{b.name}</p>
                    <p className="mt-1 text-sm text-bone/55">{b.note}</p>
                  </div>
                </div>
                <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-flare transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-x-100" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
