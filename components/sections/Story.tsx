"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/motion";
import { story } from "@/lib/content";

export default function Story() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);

      // The spine draws as you read
      gsap.fromTo(
        q("[data-spine]"),
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: q("[data-beats]")[0], start: "top 60%", end: "bottom 60%", scrub: true } }
      );

      q("[data-beat]").forEach((beat) => {
        const year = beat.querySelector("[data-year]");
        const dot = beat.querySelector("[data-dot]");
        const body = beat.querySelectorAll("[data-beat-body]");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: beat, start: "top 62%", end: "bottom 38%", toggleActions: "play reverse play reverse" },
        });
        tl.to(year, { color: "#ff5a2b", duration: 0.6, ease: "power2.out" }, 0)
          .fromTo(dot, { scale: 0 }, { scale: 1, duration: 0.6, ease: "back.out(3)" }, 0)
          .from(body, { y: 24, opacity: 0, duration: 0.8, stagger: 0.06 }, 0.05);
      });
    },
    { scope: root }
  );

  return (
    <section id="story" ref={root} className="relative z-10 bg-ink text-bone" aria-label="Career story">
      <div className="px-gutter pb-24 pt-24 sm:pt-36 lg:pb-36">
        <div className="mb-12 flex items-center gap-4 text-bone/70">
          <span className="eyebrow">(08) — Career story</span>
          <span data-reveal="rule" className="rule flex-1" />
        </div>

        <p data-reveal="scrub-words" className="serif max-w-[22ch] text-[10vw] leading-[1] sm:text-[7vw] lg:text-[5vw]">
          {story.line}
        </p>

        <ol data-beats className="relative mt-20 lg:mt-32">
          {/* spine */}
          <span className="absolute bottom-0 left-[0.4rem] top-0 w-px bg-bone/12 lg:left-1/2" aria-hidden="true" />
          <span data-spine className="absolute bottom-0 left-[0.4rem] top-0 w-px origin-top bg-flare lg:left-1/2" aria-hidden="true" />

          {story.beats.map((b, i) => (
            <li
              key={b.year}
              data-beat
              className={`relative grid grid-cols-1 gap-4 pb-20 pl-10 lg:grid-cols-2 lg:gap-24 lg:pb-28 lg:pl-0`}
            >
              <span
                data-dot
                className="absolute left-0 top-[1.2rem] h-3.5 w-3.5 rounded-full bg-flare lg:left-1/2 lg:top-[3vw] lg:-translate-x-1/2"
                aria-hidden="true"
              />
              <div className={`${i % 2 ? "lg:order-2" : "lg:text-right"}`}>
                <p
                  data-year
                  className="display text-[24vw] leading-[0.8] text-transparent lg:text-[12vw]"
                  style={{ WebkitTextStroke: "1px rgba(238,231,218,0.45)" }}
                >
                  {b.year}
                </p>
              </div>
              <div className={`${i % 2 ? "lg:order-1 lg:text-right" : ""} lg:pt-[3vw]`}>
                <p data-beat-body className="eyebrow text-flare">
                  {b.label}
                </p>
                <p data-beat-body className={`mt-3 max-w-md text-xl leading-snug text-bone/80 lg:text-2xl ${i % 2 ? "lg:ml-auto" : ""}`}>
                  {b.text}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm uppercase tracking-[0.14em] text-bone/50">
          {["Sales", "Customer Relationships", "E-commerce", "Social Media", "Influencer Marketing Specialist"].map((p, i, a) => (
            <span key={p} className="flex items-center gap-3" data-reveal="rise" data-delay={i * 0.08}>
              <span className={i === a.length - 1 ? "text-flare" : ""}>{p}</span>
              {i < a.length - 1 && <span aria-hidden="true">→</span>}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
