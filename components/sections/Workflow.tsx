"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/motion";
import { workflow } from "@/lib/content";
import Artifact from "../ui/Artifacts";

export default function Workflow() {
  const root = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [active, setActive] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => setReduced(prefersReducedMotion()), []);

  useGSAP(
    () => {
      if (reduced || prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      const arts = q("[data-art]") as HTMLElement[];
      const n = arts.length;

      // Stage 0 visible, others hidden below a mask
      gsap.set(arts.slice(1), { clipPath: "inset(100% 0% 0% 0%)", yPercent: 6 });
      const fillsAll = q("[data-art-fill]");
      const linesAll = q("[data-art-line]");
      if (fillsAll.length) gsap.set(fillsAll, { scaleX: 0 });
      if (linesAll.length) gsap.set(linesAll, { strokeDashoffset: 1 });

      const bitsIn = (el: HTMLElement) => {
        const tl = gsap.timeline();
        const bits = el.querySelectorAll("[data-art-bit]");
        if (bits.length) tl.from(bits, { y: 24, opacity: 0, duration: 0.5, stagger: 0.04, ease: "expo.out" }, 0.15);
        const fills = el.querySelectorAll("[data-art-fill]");
        if (fills.length) tl.to(fills, { scaleX: 1, duration: 0.6, stagger: 0.05, ease: "expo.out" }, 0.2);
        const lines = el.querySelectorAll("[data-art-line]");
        if (lines.length) tl.to(lines, { strokeDashoffset: 0, duration: 0.6, stagger: 0.04, ease: "power2.out" }, 0.1);
        return tl;
      };

      // First stage animates in as the pin engages
      gsap.timeline({ scrollTrigger: { trigger: pinRef.current, start: "top 60%", once: true } }).add(bitsIn(arts[0]));

      const tl = gsap.timeline({ defaults: { ease: "expo.inOut" } });
      tl.addLabel("s0");
      for (let i = 1; i < n; i++) {
        const at = i - 1 + 0.2;
        tl.to(arts[i - 1], { clipPath: "inset(0% 0% 100% 0%)", yPercent: -6, duration: 0.6 }, at)
          .to(arts[i], { clipPath: "inset(0% 0% 0% 0%)", yPercent: 0, duration: 0.6 }, at + 0.1)
          .add(bitsIn(arts[i]), at + 0.25)
          .to(q("[data-verb-track]"), { yPercent: (-100 / n) * i, duration: 0.6 }, at)
          .to(q("[data-ghost-track]"), { yPercent: (-100 / n) * i, duration: 0.8 }, at)
          .addLabel(`s${i}`, at + 0.8);
      }
      tl.to({}, { duration: 0.4 }); // hold on the last stage
      tlRef.current = tl;

      stRef.current = ScrollTrigger.create({
        trigger: pinRef.current,
        start: "top top",
        end: () => `+=${window.innerHeight * (n - 0.3)}`,
        pin: true,
        scrub: 0.6,
        animation: tl,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        snap: { snapTo: "labelsDirectional", duration: { min: 0.2, max: 0.7 }, delay: 0.08, ease: "power2.inOut" },
        onUpdate: (self) => {
          const idx = Math.max(0, Math.min(n - 1, Math.round(tl.time())));
          setActive((a) => (a === idx ? a : idx));
          gsap.set(q("[data-rail-fill]"), { scaleY: self.progress });
        },
      });
    },
    { scope: root, dependencies: [reduced] }
  );

  const jump = (i: number) => {
    const st = stRef.current;
    const tl = tlRef.current;
    if (!st || !tl) return;
    const y = st.start + ((tl.labels[`s${i}`] ?? 0) / tl.duration()) * (st.end - st.start);
    window.__lenis ? window.__lenis.scrollTo(y, { duration: 1.2 }) : window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section id="work" ref={root} className="relative z-10 bg-bone text-ink" aria-label="Influencer Marketing Specialist workflow">
      <div className="px-gutter pb-16 pt-24 sm:pt-36">
        <div className="mb-10 flex items-center gap-4">
          <span className="eyebrow">(03) — Influencer Marketing Specialist</span>
          <span data-reveal="rule" className="rule flex-1" />
        </div>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <h2 data-reveal="lines" className="display text-[15vw] lg:col-span-8 lg:text-[8.4vw]">
            From first search to a growing creator network
          </h2>
          <p data-reveal="lines" data-delay="0.15" className="self-end text-lg leading-snug lg:col-span-4 lg:text-xl">
            Every collaboration runs the same disciplined route — eight stages, managed end to end at Upchar, from creator selection
            and deal confirmation through dispatch, payment, posting and follow-up.
          </p>
        </div>
      </div>

      {reduced ? (
        <ol className="space-y-16 px-gutter pb-24">
          {workflow.map((s) => (
            <li key={s.key} className="grid grid-cols-1 gap-6 border-t border-ink/15 pt-6 lg:grid-cols-2">
              <div>
                <p className="text-sm tabular-nums text-muted">{s.key} / 08</p>
                <h3 className="display text-6xl">{s.verb}</h3>
                <p className="mt-3 max-w-md text-lg">{s.line}</p>
              </div>
              <div className="flex justify-center rounded-2xl bg-ink p-8 text-[2.4vw] lg:text-[0.9vw]">
                <Artifact kind={s.artifact} />
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <div ref={pinRef} className="relative h-[100svh] overflow-hidden">
          <div className="grid h-full grid-cols-1 grid-rows-[auto_1fr] gap-4 px-gutter pb-5 pt-20 lg:grid-cols-12 lg:grid-rows-1 lg:gap-10 lg:pb-8 lg:pt-24">
            {/* Left: stage type + rail */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="flex items-baseline gap-2 text-sm tabular-nums">
                  <span className="text-flare">{workflow[active].key}</span>
                  <span className="text-muted">/ 08</span>
                  <span className="ml-3 text-muted">Campaign workflow</span>
                </p>
                <div className="mt-2 h-[17vw] overflow-hidden lg:mt-4 lg:h-[8.2vw]">
                  <div data-verb-track className="will-change-transform">
                    {workflow.map((s) => (
                      <p key={s.key} className="display flex h-[17vw] items-center text-[17vw] lg:h-[8.2vw] lg:text-[8.2vw]">
                        {s.verb}
                      </p>
                    ))}
                  </div>
                </div>
                <p key={active} className="mt-3 max-w-md text-base leading-snug text-ink/80 [animation:fadeIn_.6s_ease] lg:mt-6 lg:text-xl">
                  {workflow[active].line}
                </p>
              </div>

              {/* Rail — clickable stage index */}
              <div className="relative mt-6 hidden gap-6 lg:flex">
                <div className="relative w-px bg-ink/15">
                  <div data-rail-fill className="absolute inset-0 origin-top scale-y-0 bg-flare" />
                </div>
                <ol className="grid grid-cols-2 gap-x-8 gap-y-2">
                  {workflow.map((s, i) => (
                    <li key={s.key}>
                      <button
                        type="button"
                        onClick={() => jump(i)}
                        className={`flex items-baseline gap-3 text-left text-sm transition-colors duration-500 ${
                          i === active ? "text-ink" : i < active ? "text-ink/55" : "text-ink/30"
                        }`}
                      >
                        <span className="tabular-nums text-xs">{s.key}</span>
                        <span className={i === active ? "serif text-lg italic" : ""}>{s.verb}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Right: the stage — artifacts swap in with masks */}
            <div
              className="relative min-h-0 overflow-hidden rounded-[1.2rem] bg-ink text-[2.5vw] sm:text-[1.8vw] lg:col-span-7 lg:text-[0.95vw]"
              data-cursor="default"
            >
              {/* Ghost verb behind the artifact */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 h-[1em] -translate-y-1/2 overflow-hidden text-[22vw] lg:text-[13vw]">
                <div data-ghost-track>
                  {workflow.map((s) => (
                    <p key={s.key} className="display h-[1em] whitespace-nowrap text-center leading-[1] text-bone/[0.05]">
                      {s.verb}
                    </p>
                  ))}
                </div>
              </div>
              {workflow.map((s) => (
                <div key={s.key} data-art className="absolute inset-0 flex items-center justify-center p-[2em] will-change-transform">
                  <Artifact kind={s.artifact} />
                </div>
              ))}
              <p className="eyebrow absolute bottom-4 left-5 text-[0.6rem] text-bone/45">Conceptual illustration — not client data</p>
              {/* Mobile progress dots */}
              <div className="absolute right-5 top-4 flex gap-1.5 lg:hidden">
                {workflow.map((s, i) => (
                  <span key={s.key} className={`h-1 rounded-full transition-all duration-500 ${i === active ? "w-5 bg-flare" : "w-1 bg-bone/30"}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
