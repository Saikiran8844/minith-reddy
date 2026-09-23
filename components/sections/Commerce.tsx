"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/motion";
import { commerce } from "@/lib/content";
import Plate, { type PlateVariant } from "../ui/Plate";

const PRODUCTS: { v: PlateVariant; name: string }[] = [
  { v: "shelf", name: "Product A" },
  { v: "drop", name: "Product B" },
  { v: "unbox", name: "Product C" },
];

export default function Commerce() {
  const root = useRef<HTMLElement>(null);
  const eq = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add({ desktop: "(min-width: 1024px)", mobile: "(max-width: 1023px)" }, (ctx) => {
        const { desktop } = ctx.conditions as { desktop: boolean };
        const tl = gsap.timeline({
          defaults: { ease: "power3.inOut" },
          scrollTrigger: desktop
            ? { trigger: eq.current, start: "top top", end: "+=140%", pin: true, scrub: 0.8, anticipatePin: 1 }
            : { trigger: eq.current, start: "top 75%", end: "bottom 40%", scrub: 0.8 },
        });
        tl.from(q("[data-eq-word='0']"), { xPercent: -60, opacity: 0 }, 0)
          .from(q("[data-eq-word='1']"), { yPercent: 80, opacity: 0 }, 0.1)
          .from(q("[data-eq-word='2']"), { xPercent: 60, opacity: 0 }, 0.2)
          .from(q("[data-eq-op]"), { rotate: -180, scale: 0, stagger: 0.1 }, 0.25)
          .to(q("[data-eq-row]"), { scale: desktop ? 0.62 : 0.9, yPercent: desktop ? -30 : 0, opacity: 0.35 }, 0.9)
          .fromTo(q("[data-eq-result]"), { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "expo.inOut" }, 1.05)
          .from(q("[data-eq-result] > span"), { yPercent: 40 }, 1.05);
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section id="commerce" ref={root} className="relative z-10 bg-bone-2 text-ink" aria-label="E-commerce experience">
      <div className="px-gutter pt-24 sm:pt-36">
        <div className="flex items-center gap-4">
          <span className="eyebrow">(05) — E-commerce</span>
          <span data-reveal="rule" className="rule flex-1" />
          <span className="eyebrow hidden sm:inline">CarrotKart / LX7 · Shopify</span>
        </div>
      </div>

      {/* The equation */}
      <div ref={eq} className="flex min-h-[70svh] flex-col items-center justify-center overflow-hidden px-gutter py-16 lg:h-[100svh]">
        <div data-eq-row className="flex flex-col items-center gap-2 text-center lg:flex-row lg:gap-[2vw]">
          {commerce.equation.map((w, i) => (
            <span key={w} className="flex items-center gap-2 lg:gap-[2vw]">
              <span data-eq-word={i} className="display text-[13vw] lg:text-[9vw]">
                {w}
              </span>
              {i < commerce.equation.length - 1 && (
                <span data-eq-op className="serif hidden text-[8vw] text-flare lg:inline lg:text-[6vw]">
                  +
                </span>
              )}
            </span>
          ))}
        </div>
        <p data-eq-result className="mt-8 flex items-baseline gap-4 overflow-hidden lg:-mt-[4vw]">
          <span className="serif text-[8vw] italic text-flare lg:text-[5vw]">=</span>
          <span className="serif text-[13vw] italic leading-none lg:text-[9vw]">{commerce.result}</span>
        </p>
      </div>

      {/* Explanation + store concept */}
      <div className="grid grid-cols-1 gap-14 px-gutter pb-24 lg:grid-cols-12 lg:pb-36">
        <div className="lg:col-span-5">
          <p data-reveal="lines" className="text-2xl leading-snug lg:text-[2vw] lg:leading-[1.2]">
            {commerce.body}
          </p>
          <ul className="mt-12">
            {commerce.tasks.map((t, i) => (
              <li key={t.label} data-reveal="rise" data-delay={i * 0.06} className="flex gap-6 border-t border-ink/15 py-5">
                <span className="w-28 shrink-0 eyebrow pt-1 text-ink/55">{t.label}</span>
                <span className="text-lg leading-snug">{t.text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Concept storefront — layered, parallax */}
        <div className="relative lg:col-span-6 lg:col-start-7" data-cursor="view" data-cursor-label="Concept">
          <div data-reveal="clip" className="relative overflow-hidden rounded-[1rem] bg-bone p-4 shadow-[0_2rem_4rem_-2rem_rgba(0,0,0,0.35)] sm:p-6">
            <div>
              <div className="flex items-center justify-between border-b border-ink/10 pb-4">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                </div>
                <span className="text-xs text-ink/50">Storefront — concept layout</span>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {["All", "New in", "Promotions", "Collections"].map((c, i) => (
                  <span key={c} className={`rounded-full border px-3 py-1 text-xs ${i === 2 ? "border-ink bg-ink text-bone" : "border-ink/20"}`}>
                    {c}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between bg-flare px-5 py-4 text-ink">
                <span className="serif text-2xl italic sm:text-3xl">Seasonal promotion</span>
                <span className="eyebrow">Banner</span>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3">
                {PRODUCTS.map((p) => (
                  <div key={p.name}>
                    <div className="aspect-[4/5] overflow-hidden text-[2vw] lg:text-[0.7vw]">
                      <Plate variant={p.v} label={false} />
                    </div>
                    <p className="mt-2 text-sm">{p.name}</p>
                    <p className="text-xs text-ink/45">Collection · Promo</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Layered creator frame drifting over the storefront — social feeding the store */}
          <div
            data-parallax="0.25"
            className="absolute -bottom-10 -left-6 w-[34%] rotate-[-6deg] overflow-hidden rounded-[1rem] shadow-[0_1.5rem_3rem_-1rem_rgba(0,0,0,0.5)] sm:-left-12 lg:-left-16"
          >
            <div className="aspect-[9/16] text-[2.4vw] lg:text-[0.8vw]">
              <Plate variant="review" />
            </div>
          </div>
          <p className="eyebrow mt-16 text-right text-ink/50">Concept visual — no real store data shown</p>
        </div>
      </div>
    </section>
  );
}
