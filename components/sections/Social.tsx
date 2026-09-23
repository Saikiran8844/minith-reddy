"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion, isLowPower } from "@/lib/motion";
import { socialThinking } from "@/lib/content";
import Plate, { type PlateVariant } from "../ui/Plate";

type Post = { v: PlateVariant; format: string; idea: string; tall?: boolean };

const COLUMNS: Post[][] = [
  [
    { v: "drop", format: "Product launch", idea: "Promotion concept built around a product and a market trend.", tall: true },
    { v: "grid", format: "Content theme", idea: "A repeatable theme that keeps the feed consistent." },
    { v: "voice", format: "Creator voice", idea: "The creator explains it in their own words, for their own audience.", tall: true },
  ],
  [
    { v: "reel", format: "Short-form reel", idea: "A quick product-in-use format for discovery.", tall: true },
    { v: "unbox", format: "Unboxing", idea: "Product dispatched to the creator becomes the content itself." },
    { v: "shelf", format: "Collection", idea: "Social content that points to a store collection.", tall: true },
    { v: "review", format: "Honest review", idea: "Longer-form creator take for considered purchases." },
  ],
  [
    { v: "route", format: "Campaign route", idea: "Posting timeline mapped from brief to delivery." },
    { v: "voice", format: "Collab post", idea: "Brand × creator co-post aligned to the campaign objective.", tall: true },
    { v: "drop", format: "Promo update", idea: "Promotional update mirrored across social and store." },
  ],
];

export default function Social() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduce = prefersReducedMotion();
      const q = gsap.utils.selector(root);

      if (!reduce) {
        const speeds = isLowPower() ? [-6, 6, -6] : [-18, 12, -24];
        q("[data-col]").forEach((col, i) => {
          gsap.fromTo(
            col,
            { yPercent: -speeds[i] },
            { yPercent: speeds[i], ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } }
          );
        });
        // Centre title scales up from behind the feed
        gsap.fromTo(
          q("[data-social-title]"),
          { scale: 0.7, opacity: 0.2 },
          { scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 70%", end: "top top", scrub: true } }
        );
      }

      // Hover: tilt toward pointer + reveal caption (desktop)
      if (!window.matchMedia("(pointer: fine)").matches || reduce) return;
      const posts = q("[data-post]") as HTMLElement[];
      const cleanups = posts.map((post) => {
        const inner = post.querySelector<HTMLElement>("[data-post-inner]")!;
        const cap = post.querySelector<HTMLElement>("[data-post-cap]")!;
        const rx = gsap.quickTo(inner, "rotationX", { duration: 0.6, ease: "power3" });
        const ry = gsap.quickTo(inner, "rotationY", { duration: 0.6, ease: "power3" });
        const move = (e: PointerEvent) => {
          const b = post.getBoundingClientRect();
          ry(((e.clientX - b.left) / b.width - 0.5) * 14);
          rx(-((e.clientY - b.top) / b.height - 0.5) * 14);
        };
        const enter = () => gsap.to(cap, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: "expo.out" });
        const leave = () => {
          rx(0);
          ry(0);
          gsap.to(cap, { clipPath: "inset(100% 0% 0% 0%)", duration: 0.5, ease: "expo.out" });
        };
        post.addEventListener("pointermove", move);
        post.addEventListener("pointerenter", enter);
        post.addEventListener("pointerleave", leave);
        return () => {
          post.removeEventListener("pointermove", move);
          post.removeEventListener("pointerenter", enter);
          post.removeEventListener("pointerleave", leave);
        };
      });
      return () => cleanups.forEach((c) => c());
    },
    { scope: root }
  );

  return (
    <section id="social" ref={root} className="relative z-10 overflow-clip bg-ink text-bone" aria-label="Social media">
      <div className="px-gutter pt-24 sm:pt-36">
        <div className="flex items-center gap-4 text-bone/70">
          <span className="eyebrow">(06) — Social Media</span>
          <span data-reveal="rule" className="rule flex-1" />
          <span className="eyebrow hidden sm:inline">Instagram · Facebook</span>
        </div>
      </div>

      <div className="relative mt-10 h-[150svh] sm:h-[170svh]">
        {/* Feed wall */}
        <div className="absolute inset-0 grid grid-cols-2 gap-3 px-gutter sm:grid-cols-3 sm:gap-5 lg:px-[8vw]" style={{ perspective: "1200px" }}>
          {COLUMNS.map((col, ci) => (
            <div key={ci} data-col className={`flex flex-col gap-3 sm:gap-5 ${ci === 2 ? "hidden sm:flex" : ""} ${ci === 1 ? "pt-[20vh]" : ""}`}>
              {col.map((p, pi) => (
                <article key={pi} data-post className="relative" data-cursor="view" data-cursor-label="Idea">
                  <div data-post-inner className="relative overflow-hidden rounded-[0.8rem] will-change-transform" style={{ transformStyle: "preserve-3d" }}>
                    <div className={`${p.tall ? "aspect-[4/5]" : "aspect-square"} text-[3vw] sm:text-[1.6vw] lg:text-[1vw]`}>
                      <Plate variant={p.v} />
                    </div>
                    <div
                      data-post-cap
                      className="absolute inset-x-0 bottom-0 hidden bg-bone p-4 text-ink sm:block [@media(pointer:fine)]:[clip-path:inset(100%_0%_0%_0%)]"
                    >
                      <p className="eyebrow text-ink/55">{p.format}</p>
                      <p className="mt-1 text-sm leading-snug">{p.idea}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>

        {/* Centre statement, sticky over the moving feed */}
        <div className="pointer-events-none sticky top-0 flex h-[100svh] items-center justify-center px-gutter">
          <h2 data-social-title className="text-center mix-blend-difference">
            <span className="display block text-[19vw] text-bone lg:text-[13vw]">Made for</span>
            <span className="serif block text-[21vw] italic leading-[0.8] text-bone lg:text-[14vw]">the feed</span>
          </h2>
        </div>
      </div>

      {/* Process, not metrics */}
      <div className="relative z-10 bg-ink px-gutter pb-24 pt-10 lg:pb-36">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <p data-reveal="lines" className="text-2xl leading-snug lg:col-span-5 lg:text-[2vw] lg:leading-[1.2]">
            No vanity numbers here — just the thinking behind social that sells: ideas rooted in the product, themes that stay
            consistent, creators chosen for fit, and timelines that hold.
          </p>
          <ol className="grid grid-cols-1 gap-px bg-bone/10 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {socialThinking.map((s, i) => (
              <li key={s.title} data-reveal="rise" data-delay={i * 0.06} className="bg-ink p-6">
                <span className="text-xs tabular-nums text-flare">0{i + 1}</span>
                <h3 className="serif mt-3 text-3xl italic">{s.title}</h3>
                <p className="mt-2 text-bone/65">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
