"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/motion";
import { capabilities, tools } from "@/lib/content";

export default function Capabilities() {
  const root = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const prev = useRef(-1);
  const [active, setActive] = useState(-1);
  const api = useRef<{ show: (i: number) => void; hide: () => void } | null>(null);

  useGSAP(
    (_c, contextSafe) => {
      const q = gsap.utils.selector(root);
      const cards = q("[data-cap-card]") as HTMLElement[];
      gsap.set(cards, { clipPath: "inset(100% 0% 0% 0%)" });
      const reduce = prefersReducedMotion();
      const fine = window.matchMedia("(pointer: fine)").matches;

      const show = contextSafe!((i: number) => {
        if (i === prev.current) return;
        const from = prev.current;
        prev.current = i;
        setActive(i);
        cards.forEach((c, k) => {
          gsap.set(c, { zIndex: k === i ? 2 : k === from ? 1 : 0 });
        });
        gsap.fromTo(
          cards[i],
          { clipPath: from < i ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: reduce ? 0 : 0.8, ease: "expo.out", overwrite: true }
        );
        gsap.fromTo(cards[i].querySelector("[data-cap-glyph]"), { yPercent: 40, rotate: -10 }, { yPercent: 0, rotate: 0, duration: reduce ? 0 : 1, ease: "expo.out" });
        gsap.to(preview.current, { autoAlpha: 1, scale: 1, duration: reduce ? 0 : 0.5, ease: "expo.out" });
      });
      const hide = contextSafe!(() => {
        if (!fine) return;
        prev.current = -1;
        setActive(-1);
        gsap.to(preview.current, { autoAlpha: 0, scale: 0.85, duration: reduce ? 0 : 0.4, ease: "expo.out" });
      });
      api.current = { show, hide };

      if (fine) {
        // Preview floats beside the pointer, lagging slightly, with a tilt from velocity
        const xTo = gsap.quickTo(preview.current, "x", { duration: reduce ? 0 : 0.7, ease: "power3" });
        const yTo = gsap.quickTo(preview.current, "y", { duration: reduce ? 0 : 0.7, ease: "power3" });
        const rTo = gsap.quickTo(preview.current, "rotate", { duration: 0.9, ease: "power3" });
        let lastX = 0;
        const list = q("[data-cap-list]")[0] as HTMLElement;
        const move = (e: PointerEvent) => {
          const b = root.current!.getBoundingClientRect();
          xTo(e.clientX - b.left);
          yTo(e.clientY - b.top);
          rTo(gsap.utils.clamp(-10, 10, (e.clientX - lastX) * (reduce ? 0 : 0.6)));
          lastX = e.clientX;
        };
        list.addEventListener("pointermove", move);
        return () => list.removeEventListener("pointermove", move);
      }

      if (!fine) {
        // Touch: the row crossing the middle of the screen becomes active
        ScrollTrigger.create({
          trigger: q("[data-cap-list]")[0],
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (s) => gsap.to(preview.current, { autoAlpha: s.isActive ? 1 : 0, scale: s.isActive ? 1 : 0.9, duration: 0.4 }),
        });
        q("[data-cap-row]").forEach((row, i) => {
          ScrollTrigger.create({
            trigger: row,
            start: "top 55%",
            end: "bottom 55%",
            onToggle: (s) => s.isActive && show(i),
          });
        });
      }
    },
    { scope: root }
  );

  return (
    <section id="capabilities" ref={root} className="relative z-10 overflow-hidden bg-ink text-bone" aria-label="Capabilities">
      <div className="px-gutter pb-10 pt-24 sm:pt-36">
        <div className="mb-10 flex items-center gap-4 text-bone/70">
          <span className="eyebrow">(04) — Capabilities</span>
          <span data-reveal="rule" className="rule flex-1" />
        </div>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 data-reveal="lines" className="display text-[14vw] lg:text-[7vw]">
            What I bring
            <br />
            to the table
          </h2>
          <p data-reveal="lines" className="max-w-sm text-bone/65 lg:text-right">
            Ten disciplines, one throughline: getting the right product in front of the right audience through the right people.
          </p>
        </div>
      </div>

      {/* Floating preview (desktop follows the pointer; mobile pins bottom-right) */}
      <div
        ref={preview}
        aria-hidden="true"
        className="pointer-events-none invisible fixed right-4 top-20 z-30 h-[42vw] w-[32vw] scale-90 text-[3.2vw] sm:h-[30vw] sm:w-[23vw] sm:text-[2vw] [@media(pointer:fine)]:absolute [@media(pointer:fine)]:top-0 [@media(pointer:fine)]:left-0 [@media(pointer:fine)]:right-auto [@media(pointer:fine)]:top-0 [@media(pointer:fine)]:-ml-[9vw] [@media(pointer:fine)]:-mt-[12vw] [@media(pointer:fine)]:h-[24vw] [@media(pointer:fine)]:w-[18vw] [@media(pointer:fine)]:text-[1.1vw]"
      >
        {capabilities.map((c, i) => (
          <div
            key={c.name}
            data-cap-card
            className="absolute inset-0 flex flex-col justify-between overflow-hidden p-[1.2em]"
            style={{ background: c.tone, color: i === 6 || i === 1 ? "#0e0d0b" : "#eee7da" }}
          >
            <span className="text-[0.7em] uppercase tracking-[0.16em] opacity-80">{String(i + 1).padStart(2, "0")} / 10</span>
            <span data-cap-glyph className="block text-center text-[6em] leading-none">{c.glyph}</span>
            <span className="serif text-[1.35em] italic leading-tight">{c.note}</span>
          </div>
        ))}
      </div>

      <ul data-cap-list className="relative border-t border-bone/10" onPointerLeave={() => api.current?.hide()}>
        {capabilities.map((c, i) => (
          <li key={c.name} data-cap-row>
            <div
              onPointerEnter={() => api.current?.show(i)}
              className={`group relative flex items-baseline gap-4 border-b border-bone/10 px-gutter py-3 transition-colors duration-500 sm:py-4 ${
                active === i ? "text-bone" : active === -1 ? "text-bone" : "text-bone/25"
              }`}
              data-cursor="hide"
            >
              <span className="w-8 shrink-0 text-xs tabular-nums text-bone/40">{String(i + 1).padStart(2, "0")}</span>
              <span className="display text-[10.5vw] transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-x-[2vw] sm:text-[7.2vw] lg:text-[5.6vw]">
                {c.name}
              </span>
              <span className="ml-auto hidden max-w-[16rem] text-right text-sm text-bone/50 opacity-0 transition-opacity duration-500 group-hover:opacity-100 lg:block">
                {c.note}
              </span>
              <span
                className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-x-100"
                style={{ background: c.tone }}
              />
            </div>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-center gap-x-8 gap-y-3 px-gutter py-12 text-sm text-bone/55">
        <span className="eyebrow text-bone/40">Toolkit</span>
        {tools.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </section>
  );
}
