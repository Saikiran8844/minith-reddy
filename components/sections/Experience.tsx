"use client";

import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/motion";
import { primaryRoles, foundationRoles, progression, type Role } from "@/lib/content";
import Image from "next/image";
import StoryFrame from "../ui/StoryFrame";

// Which progression steps each panel lights up (index into `progression`)
const PANEL_STEPS = [[], [0, 1], [2, 3], [4]];

export default function Experience() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState<number[]>([]);

  const [upchar, carrot] = primaryRoles;

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const panels = gsap.utils.toArray<HTMLElement>("[data-panel]", root.current);
        const distance = () => track.current!.scrollWidth - window.innerWidth;

        const tween = gsap.to(track.current, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              const idx = Math.min(panels.length - 1, Math.round(self.progress * (panels.length - 1)));
              setStep(PANEL_STEPS[idx] ?? []);
            },
          },
        });

        // Layered motion inside the horizontal track
        panels.forEach((panel) => {
          panel.querySelectorAll<HTMLElement>("[data-h-speed]").forEach((el) => {
            gsap.fromTo(
              el,
              { xPercent: Number(el.dataset.hSpeed) * 100 },
              {
                xPercent: -Number(el.dataset.hSpeed) * 100,
                ease: "none",
                scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
              }
            );
          });
          const clip = panel.querySelector<HTMLElement>("[data-h-clip]");
          if (clip) {
            gsap.fromTo(
              clip,
              { clipPath: "inset(0% 100% 0% 0%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                ease: "expo.inOut",
                duration: 1.4,
                scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left 70%", toggleActions: "play none none reverse" },
              }
            );
          }
          const items = panel.querySelectorAll("[data-h-item]");
          if (!items.length) return;
          gsap.from(items, {
            y: 40,
            opacity: 0,
            stagger: 0.05,
            duration: 1,
            scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left 60%", toggleActions: "play none none reverse" },
          });
        });

        return () => setStep([]);
      });

      mm.add("(max-width: 1023px)", () => {
        gsap.utils.toArray<HTMLElement>("[data-panel]", root.current).forEach((panel, i) => {
          ScrollTrigger.create({
            trigger: panel,
            start: "top 60%",
            end: "bottom 40%",
            onToggle: (s) => s.isActive && setStep(PANEL_STEPS[i] ?? []),
          });
        });
      });

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section id="experience" ref={root} className="relative z-10 overflow-hidden bg-ink text-bone" aria-label="Experience">
      {/* Progression rail — Sales → … → Influencer Marketing Specialist */}
      <div className="sticky top-0 z-20 hidden px-gutter pt-24 lg:absolute lg:inset-x-0 lg:block">
        <ol className="flex items-center gap-3 text-xs uppercase tracking-[0.14em]">
          {progression.map((p, i) => (
            <li key={p} className="flex items-center gap-3">
              <span className={`transition-colors duration-700 ${step.includes(i) ? "text-flare" : "text-bone/35"}`}>{p}</span>
              {i < progression.length - 1 && <span className="text-bone/25">→</span>}
            </li>
          ))}
        </ol>
      </div>

      <div ref={track} className="flex flex-col lg:h-[100svh] lg:w-max lg:flex-row">
        {/* 0 — Opening panel */}
        <div data-panel className="flex min-h-[80svh] w-full shrink-0 flex-col justify-end px-gutter pb-16 pt-28 lg:h-full lg:w-[70vw] lg:pb-20">
          <p className="eyebrow mb-8 text-bone/60">(02) — Experience</p>
          <h2 className="display text-[18vw] lg:text-[11vw]">
            The <span className="serif font-normal normal-case italic text-flare">route</span>
            <br />
            to creators
          </h2>
          <p className="mt-8 max-w-md text-lg text-bone/70">
            A career that moved from the showroom floor to the creator&apos;s inbox — each role adding a layer the next one needed.
          </p>
          <p className="eyebrow mt-10 hidden items-center gap-3 text-bone/50 lg:flex" data-cursor="drag">
            <span className="h-px w-12 bg-bone/40" /> Keep scrolling
          </p>
        </div>

        {/* 1 — Foundations (secondary) */}
        <div data-panel className="flex w-full shrink-0 flex-col justify-center border-t border-bone/10 px-gutter py-20 lg:h-full lg:w-[92vw] lg:border-l lg:border-t-0 lg:py-0 lg:pt-20">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-bone/50">Foundations · 2022 — 2026</p>
              <h3 className="display mt-3 text-[14vw] lg:text-[6.5vw]">
                Sales &amp; <span className="serif font-normal normal-case italic">customers</span>
              </h3>
            </div>
            <p className="hidden max-w-xs text-sm text-bone/60 lg:block">
              Where the commercial instinct was built: understanding needs, handling objections, following up, earning trust.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-px bg-bone/10 lg:grid-cols-3">
            {foundationRoles.map((r) => (
              <FoundationCard key={r.id} role={r} />
            ))}
          </div>
        </div>

        {/* 2 — CarrotKart / LX7 */}
        <FeatureRole role={carrot} index="B" visual="commerce" />

        {/* 3 — Upchar */}
        <FeatureRole role={upchar} index="A" visual="creators" />
      </div>
    </section>
  );
}

function FoundationCard({ role }: { role: Role }) {
  return (
    <article data-h-item className="group bg-ink p-6 lg:p-8" data-cursor="default">
      <p className="text-xs tabular-nums text-bone/50">{role.period}</p>
      <h4 className="mt-4 text-2xl leading-tight">{role.company}</h4>
      <p className="serif mt-1 text-lg italic text-flare">{role.title}</p>
      <ul className="mt-6 space-y-3 text-sm leading-relaxed text-bone/70">
        {role.points.map((p) => (
          <li key={p} className="flex gap-3">
            <span className="mt-2 h-px w-3 shrink-0 bg-bone/40" />
            {p}
          </li>
        ))}
      </ul>
    </article>
  );
}

function FeatureRole({ role, index, visual }: { role: Role; index: string; visual: "commerce" | "creators" }) {
  const wordmark = role.id === "upchar" ? "Upchar" : "CarrotKart";
  return (
    <div
      data-panel
      className="relative flex w-full shrink-0 flex-col justify-center overflow-hidden border-t border-bone/10 px-gutter py-20 lg:h-full lg:w-screen lg:border-l lg:border-t-0 lg:py-0 lg:pt-16"
    >
      {/* Oversized wordmark drifting at its own speed */}
      <p
        data-h-speed="0.12"
        aria-hidden="true"
        className="display pointer-events-none absolute -bottom-[2vw] left-0 whitespace-nowrap text-[26vw] text-bone/[0.04] lg:text-[20vw]"
      >
        {wordmark}
      </p>

      <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-flare text-sm text-flare">{index}</span>
            <span className="eyebrow text-bone/60">{role.chapter}</span>
          </div>
          <h3 data-h-item className="display mt-6 text-[17vw] lg:text-[6.4vw]">
            {role.company}
          </h3>
          <p data-h-item className="serif mt-3 text-2xl italic text-flare lg:text-[2vw]">
            {role.title}
          </p>
          <p data-h-item className="mt-2 text-sm tabular-nums text-bone/60">
            {role.period}
          </p>

          <div data-h-clip className="relative mt-10 hidden h-[34vh] overflow-hidden lg:block" data-cursor="view" data-cursor-label="Concept">
            {visual === "creators" ? (
              <div className="flex h-full items-center gap-4 bg-flare/10 px-6 text-[0.62vw]">
                <StoryFrame variant="voice" handle="creator.01" className="h-[90%] w-auto" />
                <StoryFrame variant="reel" handle="creator.02" className="h-[90%] w-auto" progress={1} />
                <StoryFrame variant="review" handle="creator.03" className="h-[90%] w-auto" progress={3} />
                <StoryFrame variant="drop" handle="creator.04" className="h-[90%] w-auto" progress={0} />
              </div>
            ) : (
              <div className="relative h-full w-full">
                <Image
                  src="/images/brands/carrotkart-banner.jpg"
                  alt="CarrotKart banner — India's first open-box e-commerce"
                  fill
                  sizes="40vw"
                  className="object-cover"
                />
                <div className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-ink/85 px-3 py-2 text-xs text-bone">
                  <Image src="/images/brands/lx7-mark.png" alt="LX7 logo" width={90} height={72} className="h-4 w-auto" />
                  Also for LX7
                </div>
              </div>
            )}
          </div>
        </div>

        <ol className="grid grid-cols-1 gap-x-10 lg:col-span-7 lg:grid-cols-2 lg:self-center">
          {role.points.map((p, i) => (
            <li data-h-item key={p} className="flex gap-4 border-t border-bone/15 py-5">
              <span className="text-xs tabular-nums text-bone/40">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-base leading-snug text-bone/85 lg:text-[1.02vw]">{p}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
