"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, onIntroDone, prefersReducedMotion } from "@/lib/motion";
import { profile } from "@/lib/content";
import Magnetic from "../ui/Magnetic";
import { scrollToTarget } from "../SmoothScroll";

const FIRST = "MINITH";
const LAST = "Reddy";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);

      const firstChars = q("[data-first-char]");
      const lastChars = q("[data-last-char]");
      const copyFade = q("[data-hero-copy]");

      // Choreographed entrance right as the loader curtain lifts
      gsap.set(firstChars, { yPercent: 112, rotateX: -65, opacity: 0, transformPerspective: 900 });
      gsap.set(lastChars, { yPercent: 110, x: -14, skewX: -8, opacity: 0 });
      gsap.set(copyFade, { y: 20, opacity: 0 });

      const playEntrance = () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.to(firstChars, {
          yPercent: 0,
          rotateX: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.055,
          clearProps: "transform,opacity",
        }, 0.05)
          .to(lastChars, {
            yPercent: 0,
            x: 0,
            skewX: 0,
            opacity: 1,
            duration: 1.0,
            stagger: 0.045,
            ease: "back.out(1.4)",
            clearProps: "transform,opacity",
          }, 0.25)
          .to(copyFade, {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.08,
            clearProps: "transform,opacity",
          }, 0.45);
      };

      const off = onIntroDone(playEntrance);

      // Opposing horizontal scroll-drift for editorial magazine feel
      const out = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
          pin: true,
          pinSpacing: false,
        },
      });
      out
        .to(q("[data-hero-inner]"), { yPercent: 5, ease: "none" }, 0)
        .to(q("[data-hero-first]"), { xPercent: -6, ease: "none" }, 0)
        .to(q("[data-hero-last]"), { xPercent: 8, ease: "none" }, 0)
        .to(q("[data-hero-shade]"), { opacity: 0.72, ease: "none" }, 0);

      // Safety fallback in case intro event already fired or bypassed
      const fallback = setTimeout(() => {
        if (window.__introDone) return;
        playEntrance();
      }, 4500);

      return () => {
        off();
        clearTimeout(fallback);
      };
    },
    { scope: root }
  );

  return (
    <section
      id="top"
      ref={root}
      className="relative min-h-[calc(100svh-35px)] overflow-hidden bg-ink"
      aria-label="Introduction"
    >
      <div
        data-hero-inner
        className="relative flex min-h-[calc(100svh-35px)] flex-col justify-between px-gutter pb-8 pt-24 will-change-transform sm:pb-10 sm:pt-28"
      >
        {/* Clean, unobstructed portrait */}
        <div className="pointer-events-none absolute right-0 top-[8%] z-0 aspect-[3/4] w-[78vw] max-w-none sm:bottom-0 sm:top-auto sm:w-[52vw] lg:right-[2vw] lg:h-[94%] lg:w-auto">
          <Image
            src={profile.heroPortrait}
            alt="Portrait of Minith Reddy seated at a desk in a black shirt"
            fill
            priority
            sizes="(min-width: 1024px) 44vw, (min-width: 640px) 52vw, 78vw"
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent lg:bg-gradient-to-r lg:from-ink lg:via-ink/30 lg:to-transparent" />
          <div className="absolute inset-x-0 top-0 hidden h-[24%] bg-gradient-to-b from-ink/80 to-transparent lg:block" />
        </div>

        {/* Minimal top metadata row */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <p className="eyebrow text-bone/80">{profile.role}</p>

          <div className="inline-flex items-center gap-2 rounded-full border border-bone/20 bg-ink/75 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-flare" aria-hidden="true" />
            <span className="text-[0.7rem] font-medium uppercase tracking-[0.14em] text-bone">
              1,000+ creators · South India
            </span>
          </div>
        </div>

        {/* Commanding stacked animated name + concise differentiator + 2 CTAs */}
        <div className="relative z-10 my-auto py-8 lg:py-0">
          <h1 aria-label={profile.name} className="select-none">
            <span
              data-hero-first
              className="display flex overflow-hidden pb-[0.06em] -mb-[0.06em] text-[18vw] leading-[0.82] text-bone will-change-transform sm:text-[17vw] lg:text-[13.2vw]"
              style={{ perspective: "900px" }}
            >
              {FIRST.split("").map((ch, i) => (
                <span
                  key={i}
                  data-first-char
                  aria-hidden="true"
                  className="inline-block origin-bottom transition-transform duration-300 hover:-translate-y-2 hover:text-flare"
                >
                  {ch}
                </span>
              ))}
            </span>
            <span
              data-hero-last
              className="serif flex overflow-hidden pb-[0.12em] -mb-[0.12em] pl-[6vw] text-[18vw] italic leading-[0.82] text-flare will-change-transform sm:pl-[8vw] sm:text-[17vw] lg:pl-[9vw] lg:text-[13vw]"
            >
              {LAST.split("").map((ch, i) => (
                <span
                  key={i}
                  data-last-char
                  aria-hidden="true"
                  className="inline-block origin-bottom transition-transform duration-300 hover:-translate-y-2 hover:text-bone"
                >
                  {ch}
                </span>
              ))}
            </span>
          </h1>

          <div className="mt-7 max-w-2xl lg:mt-8">
            <p
              data-hero-copy
              className="serif max-w-[28ch] text-[clamp(1.45rem,2.9vw,2.3rem)] leading-[1.16] text-bone/90"
            >
              {profile.heroHeadline}
            </p>

            <div data-hero-copy className="mt-7 flex flex-wrap items-center gap-3.5">
              <Magnetic strength={0.2}>
                <a
                  href="#work"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToTarget("#work");
                  }}
                  className="inline-flex items-center gap-2.5 rounded-full bg-flare px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:bg-bone"
                >
                  View my work
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M6 13l6 6 6-6" />
                  </svg>
                </a>
              </Magnetic>

              <Magnetic strength={0.2}>
                <a
                  href={profile.resumePath}
                  download="Minith_Reddy_Resume.pdf"
                  className="inline-flex items-center gap-2.5 rounded-full border border-bone/35 bg-ink/60 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-bone backdrop-blur-sm transition-colors duration-300 hover:border-bone hover:bg-bone hover:text-ink"
                >
                  Download resume
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M12 4v12M7 11l5 5 5-5M5 20h14" />
                  </svg>
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>

      <div
        data-hero-shade
        className="pointer-events-none absolute inset-0 bg-black opacity-0"
      />
    </section>
  );
}
