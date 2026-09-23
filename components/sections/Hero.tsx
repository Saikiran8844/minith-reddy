"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, onIntroDone, prefersReducedMotion, isLowPower } from "@/lib/motion";
import { profile } from "@/lib/content";
import Magnetic from "../ui/Magnetic";
import { scrollToTarget } from "../SmoothScroll";

const LINES = ["Social Media &", "Influencer", "Marketing"];
const BADGE = "Creators · Content · Campaigns · Growth · ";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = prefersReducedMotion();
      const q = gsap.utils.selector(root);

      // --- Entrance (runs as the loader curtain lifts) ---
      if (!reduce) {
        gsap.set(q("[data-hero-line] > span"), { yPercent: 115 });
        gsap.set(q("[data-hero-name] > span"), { yPercent: 115 });
        gsap.set(q("[data-hero-fade]"), { autoAlpha: 0, y: 16 });
        gsap.set(q("[data-hero-portrait]"), { clipPath: "inset(100% 0% 0% 0%)" });
      }

      const off = onIntroDone(() => {
        if (reduce) return;
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.to(q("[data-hero-portrait]"), { clipPath: "inset(0% 0% 0% 0%)", duration: 1.8, ease: "expo.inOut" }, 0)
          .to(q("[data-hero-name] > span"), { yPercent: 0, duration: 1.3, stagger: 0.06 }, 0.15)
          .to(q("[data-hero-line] > span"), { yPercent: 0, duration: 1.5, stagger: 0.09 }, 0.25)
          .to(q("[data-hero-fade]"), { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.06 }, 0.9);
      });

      if (reduce) return off;

      // --- Scroll-out: the hero stays put while the next section slides over it ---
      const out = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true, pin: true, pinSpacing: false },
      });
      out
        .to(q("[data-hero-inner]"), { yPercent: 6, ease: "none" }, 0)
        .to(q("[data-hero-shade]"), { opacity: 0.75, ease: "none" }, 0)
        .to(q("[data-hero-line='0']"), { xPercent: -8, ease: "none" }, 0)
        .to(q("[data-hero-line='2']"), { xPercent: 6, ease: "none" }, 0)
;

      // --- Pointer depth on the creator stack (desktop only) ---
      if (!isLowPower()) {
        const frames = q("[data-depth]");
        if (!frames.length) return off;
        const movers = frames.map((f) => ({
          x: gsap.quickTo(f, "x", { duration: 1.2, ease: "power3" }),
          y: gsap.quickTo(f, "y", { duration: 1.2, ease: "power3" }),
          d: Number((f as HTMLElement).dataset.depth),
        }));
        const move = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          movers.forEach((m) => {
            m.x(nx * m.d * 60);
            m.y(ny * m.d * 40);
          });
        };
        window.addEventListener("pointermove", move, { passive: true });
        return () => {
          off();
          window.removeEventListener("pointermove", move);
        };
      }
      return off;
    },
    { scope: root }
  );

  return (
    <section id="top" ref={root} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink" aria-label="Introduction">
      <div data-hero-inner className="relative flex h-full flex-col justify-between px-gutter pb-6 pt-24 sm:pt-28 will-change-transform">
        {/* Hero artwork — Minith on a flare disc with orbit rings (composited from his studio portrait) */}
        <div
          data-hero-portrait
          data-cursor="view"
          data-cursor-label="Minith"
          className="absolute right-0 top-[9%] z-0 aspect-[3/4] w-[74vw] max-w-none sm:top-auto sm:bottom-0 sm:w-[60vw] lg:right-[3vw] lg:h-[100%] lg:w-auto"
        >
          <div data-hero-portrait-img className="relative h-full w-full will-change-transform">
            <Image
              src={profile.heroPortrait}
              alt="Minith Reddy at his desk in a black shirt"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, (min-width: 640px) 68vw, 100vw"
              className="object-cover object-top"
            />
          </div>
          {/* readability fade where the headline overlaps the artwork */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent lg:bg-gradient-to-r lg:from-ink lg:via-transparent lg:to-transparent" />
          {/* keeps the nav and meta text legible over the top of the photo */}
          <div className="absolute inset-x-0 top-0 hidden h-[28%] bg-gradient-to-b from-ink/80 to-transparent lg:block" />
        </div>

        {/* Meta row */}
        <div className="flex items-start justify-between gap-6 text-bone/70">
          <p data-hero-fade className="eyebrow max-w-[16rem] leading-relaxed">
            {profile.role}
          </p>
          <p data-hero-fade className="eyebrow hidden text-right leading-relaxed md:block">
            1,000+ creator network
            <br />
            across South India
          </p>
        </div>

        {/* Headline */}
        <div className="relative">
          <h1 className="relative z-10">
            <span data-hero-name className="line-mask mb-2 sm:mb-4">
              <span className="serif block text-[11vw] leading-none italic text-bone sm:text-[7.2vw] lg:text-[5.4vw]">
                Minith Reddy
              </span>
            </span>
            <span className="sr-only">— </span>
            {LINES.map((l, i) => (
              <span
                key={l}
                data-hero-line={i}
                className={`line-mask display text-[15.5vw] sm:text-[13vw] lg:text-[11.6vw] ${i === 1 ? "text-flare" : "text-bone"} ${
                  i === 2 ? "lg:pl-[16vw]" : ""
                }`}
              >
                <span>{l}</span>
              </span>
            ))}
          </h1>

        </div>

        {/* Footer row */}
        <div className="grid grid-cols-1 items-end gap-6 text-bone md:grid-cols-12">
          <p data-hero-fade className="serif text-[7vw] leading-[1.02] sm:text-4xl md:col-span-6 lg:text-[2.6vw]">
            Turning creators, content and campaigns into <em className="text-flare">brand growth.</em>
          </p>
          <div data-hero-fade className="flex items-center justify-between gap-6 md:col-span-6 md:mb-16 md:justify-end">
            <Magnetic>
              <button
                type="button"
                onClick={() => scrollToTarget("#intro")}
                className="group flex items-center gap-3 text-sm"
                data-cursor-label="Scroll"
              >
                <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-bone/40">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-500 group-hover:translate-y-1" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 4v16M5 13l7 7 7-7" />
                  </svg>
                </span>
                <span className="hidden sm:inline">Scroll to explore</span>
              </button>
            </Magnetic>

            {/* Rotating badge */}
            <div className="relative hidden h-28 w-28 shrink-0 sm:block" aria-hidden="true">
              <svg viewBox="0 0 100 100" className="spin-slow h-full w-full">
                <defs>
                  <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                </defs>
                <text className="fill-bone text-[9.2px] uppercase tracking-[0.2em]">
                  <textPath href="#badge-circle">{BADGE}</textPath>
                </text>
              </svg>
              <span className="absolute inset-0 m-auto h-3 w-3 rounded-full bg-flare" />
            </div>
          </div>
        </div>
      </div>
      <div data-hero-shade className="pointer-events-none absolute inset-0 bg-black opacity-0" />
    </section>
  );
}
