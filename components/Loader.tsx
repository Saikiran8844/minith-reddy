"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, markIntroDone, prefersReducedMotion } from "@/lib/motion";

const WORD = "MINITH";
/** "Welcome" in the three languages Minith works in — English, Telugu, Hindi. */
const GREETINGS = [
  { text: "Welcome", lang: "en" },
  { text: "స్వాగతం", lang: "te" },
  { text: "स्वागत है", lang: "hi" },
];
const CUES = ["Creators", "Content", "Campaigns", "Growth"];

export default function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      const html = document.documentElement;
      if ("scrollRestoration" in history) history.scrollRestoration = "manual";
      window.scrollTo(0, 0);
      html.style.overflow = "hidden";

      const finish = () => {
        html.style.overflow = "";
        markIntroDone();
        setDone(true);
      };

      // Elements are SSR'd hidden; place them below their masks, then reveal.
      gsap.set("[data-greet], [data-letter]", { yPercent: 110, visibility: "visible" });
      gsap.set("[data-cue]", { yPercent: 100, visibility: "visible" });

      if (prefersReducedMotion()) {
        gsap.set("[data-greet='0']", { yPercent: 0 });
        gsap.to(root.current, { autoAlpha: 0, duration: 0.3, delay: 0.8, onComplete: finish });
        return;
      }

      const counter = { v: 0 };
      const num = root.current!.querySelector<HTMLElement>("[data-count]")!;
      const greets = gsap.utils.toArray<HTMLElement>("[data-greet]");
      const cues = gsap.utils.toArray<HTMLElement>("[data-cue]");
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      const TOTAL = 2.6;

      // Counter + progress bar run underneath the whole sequence
      tl.to(counter, {
        v: 100,
        duration: TOTAL,
        ease: "power2.inOut",
        onUpdate: () => (num.textContent = String(Math.round(counter.v)).padStart(3, "0")),
      }, 0)
        .to("[data-bar]", { scaleX: 1, duration: TOTAL, ease: "power2.inOut" }, 0)
        .from("[data-meta]", { autoAlpha: 0, duration: 0.6 }, 0);

      // 1 — Welcome, in three languages
      const STEP = 0.62;
      greets.forEach((g, i) => {
        const t = 0.1 + i * STEP;
        tl.fromTo(g, { yPercent: 110 }, { yPercent: 0, duration: 0.5 }, t);
        tl.to(g, { yPercent: -110, duration: 0.28, ease: "power3.in" }, t + STEP - 0.3);
      });

      // 2 — The name
      const nameAt = 0.1 + greets.length * STEP;
      tl.fromTo("[data-letter]", { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.05 }, nameAt);

      // Cue words tick along the bottom
      cues.forEach((c, i) => {
        const t = 0.2 + i * 0.6;
        tl.fromTo(c, { yPercent: 100 }, { yPercent: 0, duration: 0.45 }, t);
        if (i < cues.length - 1) tl.to(c, { yPercent: -100, duration: 0.4, ease: "expo.in" }, t + 0.5);
      });

      // 3 — Exit: letters lift, curtain rises into the hero
      tl.to("[data-letter]", { yPercent: -110, duration: 0.7, stagger: 0.03, ease: "expo.in" }, Math.max(TOTAL, nameAt + 1) + 0.1)
        .to("[data-meta]", { autoAlpha: 0, duration: 0.3 }, "<")
        .to(root.current, {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 1,
          ease: "expo.inOut",
          onStart: () => markIntroDone(), // hero begins its entrance as the curtain lifts
        }, "-=0.25")
        .add(finish);
    },
    { scope: root }
  );

  if (done) return null;

  return (
    <div
      ref={root}
      role="status"
      aria-label="Loading Minith Reddy's portfolio"
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-bone px-gutter py-6 text-ink"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <div data-meta className="eyebrow flex justify-between">
        <span>Portfolio — {new Date().getFullYear()}</span>
        <span className="hidden sm:inline">Social Media &amp; Influencer Marketing Specialist</span>
      </div>

      <div className="grid flex-1 place-items-center">
        {/* Greetings */}
        <div className="relative h-[1.3em] w-full overflow-hidden text-center text-[16vw] [grid-area:1/1] sm:text-[11vw]" aria-hidden="true">
          {GREETINGS.map((g, i) => (
            <span
              key={g.lang}
              lang={g.lang}
              data-greet={i}
              className={`absolute inset-x-0 top-0 block leading-[1.25] ${g.lang === "en" ? "serif italic" : "font-medium"}`}
              style={{
                visibility: "hidden",
                fontFamily: g.lang === "en" ? undefined : '"Nirmala UI", "Noto Sans Telugu", "Noto Sans Devanagari", var(--font-archivo), sans-serif',
              }}
            >
              {g.text}
            </span>
          ))}
        </div>
        {/* Name */}
        <h2 className="display flex overflow-hidden text-[26vw] leading-[0.8] [grid-area:1/1] sm:text-[22vw]" aria-hidden="true">
          {WORD.split("").map((l, i) => (
            <span key={i} data-letter className="inline-block" style={{ visibility: "hidden" }}>
              {l}
            </span>
          ))}
        </h2>
      </div>

      <div data-meta className="space-y-3">
        <div className="flex items-end justify-between">
          <div className="relative h-[1.2em] w-48 overflow-hidden text-2xl italic serif sm:text-3xl">
            {CUES.map((c) => (
              <span key={c} data-cue className="absolute left-0 top-0" style={{ visibility: "hidden" }}>
                {c}
              </span>
            ))}
          </div>
          <span data-count className="display text-5xl tabular-nums sm:text-7xl">
            000
          </span>
        </div>
        <div className="h-px w-full bg-ink/15">
          <div data-bar className="h-px w-full origin-left scale-x-0 bg-ink" />
        </div>
      </div>
    </div>
  );
}
