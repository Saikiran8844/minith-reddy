"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/motion";
import {
  careerNarrative,
  foundationRoles,
  primaryRoles,
  progression,
  upcharContext,
  type Role,
} from "@/lib/content";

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
              const idx = Math.min(
                panels.length - 1,
                Math.round(self.progress * (panels.length - 1))
              );
              setStep(PANEL_STEPS[idx] ?? []);
            },
          },
        });

        panels.forEach((panel) => {
          panel.querySelectorAll<HTMLElement>("[data-h-speed]").forEach((el) => {
            gsap.fromTo(
              el,
              { xPercent: Number(el.dataset.hSpeed) * 100 },
              {
                xPercent: -Number(el.dataset.hSpeed) * 100,
                ease: "none",
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: tween,
                  start: "left right",
                  end: "right left",
                  scrub: true,
                },
              }
            );
          });
          const items = panel.querySelectorAll("[data-h-item]");
          if (!items.length) return;
          gsap.from(items, {
            y: 36,
            opacity: 0,
            stagger: 0.05,
            duration: 0.9,
            scrollTrigger: {
              trigger: panel,
              containerAnimation: tween,
              start: "left 65%",
              toggleActions: "play none none reverse",
            },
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
    <section
      id="experience"
      ref={root}
      className="relative z-10 overflow-hidden bg-ink text-bone"
      aria-label="Experience"
    >
      {/* Progression rail */}
      <div className="hidden px-gutter pt-24 lg:absolute lg:inset-x-0 lg:top-0 lg:z-20 lg:block">
        <ol className="flex items-center gap-3 text-xs uppercase tracking-[0.14em]">
          {progression.map((p, i) => (
            <li key={p} className="flex items-center gap-3">
              <span
                className={`transition-colors duration-700 ${
                  step.includes(i) ? "text-flare" : "text-bone/55"
                }`}
              >
                {p}
              </span>
              {i < progression.length - 1 && (
                <span className="text-bone/35" aria-hidden="true">
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>

      <div ref={track} className="flex flex-col lg:h-[100svh] lg:w-max lg:flex-row">
        {/* 0 — Opening panel with merged Career Story one-line narrative */}
        <div
          data-panel
          className="flex min-h-[60svh] w-full shrink-0 flex-col justify-end px-gutter pb-12 pt-16 lg:h-full lg:w-[70vw] lg:pb-16"
        >
          <p className="eyebrow mb-8 text-bone/70">(03) — Experience</p>
          <h2 className="display text-[17vw] lg:text-[10.5vw]">
            The <span className="serif font-normal normal-case italic text-flare">route</span>
            <br />
            to creators
          </h2>
          <p className="serif mt-8 max-w-xl text-2xl italic leading-snug text-bone/90 sm:text-3xl">
            {careerNarrative}
          </p>
          <p className="eyebrow mt-10 hidden items-center gap-3 text-bone/65 lg:flex" data-cursor="drag">
            <span className="h-px w-12 bg-bone/45" aria-hidden="true" /> Keep scrolling
          </p>
        </div>

        {/* 1 — Foundation roles (chronological, 2022–2026) */}
        <div
          data-panel
          className="flex w-full shrink-0 flex-col justify-center border-t border-bone/15 px-gutter py-14 lg:h-full lg:w-[92vw] lg:border-l lg:border-t-0 lg:py-0 lg:pt-16"
        >
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-bone/65">Foundations · 2022 — 2026</p>
              <h3 className="display mt-3 text-[13vw] lg:text-[6.2vw]">
                Sales &amp; <span className="serif font-normal normal-case italic">customers</span>
              </h3>
            </div>
            <p className="hidden max-w-xs text-sm text-bone/70 lg:block">
              Commercial foundation: understanding customer needs, handling objections, following up and earning repeat trust.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-px bg-bone/15 lg:grid-cols-3">
            {foundationRoles.map((r) => (
              <FoundationCard key={r.id} role={r} />
            ))}
          </div>
        </div>

        {/* 2 — CarrotKart / LX7 (with E-commerce / Shopify folded in) */}
        <FeatureRole role={carrot} index="B" visual="commerce" />

        {/* 3 — Upchar (trimmed to 3 outcome-focused lines + optional context) */}
        <FeatureRole role={upchar} index="A" visual="creators" />
      </div>
    </section>
  );
}

function FoundationCard({ role }: { role: Role }) {
  return (
    <article data-h-item className="bg-ink p-6 lg:p-8">
      <p className="text-xs tabular-nums text-bone/65">{role.period}</p>
      <h4 className="mt-4 text-2xl leading-tight text-bone">{role.company}</h4>
      <p className="serif mt-1 text-lg italic text-flare">{role.title}</p>
      <ul className="mt-6 space-y-3 text-sm leading-relaxed text-bone/80">
        {role.points.map((p) => (
          <li key={p} className="flex gap-3">
            <span className="mt-2 h-px w-3 shrink-0 bg-bone/45" aria-hidden="true" />
            {p}
          </li>
        ))}
      </ul>
    </article>
  );
}

function FeatureRole({
  role,
  index,
  visual,
}: {
  role: Role;
  index: string;
  visual: "commerce" | "creators";
}) {
  const wordmark = role.id === "upchar" ? "Upchar" : "CarrotKart";
  const hasUpcharContext =
    role.id === "upchar" &&
    (upcharContext.description || upcharContext.category || upcharContext.url);

  return (
    <div
      data-panel
      className="relative flex w-full shrink-0 flex-col justify-center overflow-hidden border-t border-bone/15 px-gutter py-14 lg:h-full lg:w-screen lg:border-l lg:border-t-0 lg:py-0 lg:pt-14"
    >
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
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-flare text-sm font-medium text-flare">
              {index}
            </span>
            <span className="eyebrow text-bone/70">{role.chapter}</span>
          </div>
          <h3 data-h-item className="display mt-6 text-[16vw] lg:text-[6.2vw]">
            {role.company}
          </h3>
          <p data-h-item className="serif mt-3 text-2xl italic text-flare lg:text-[2vw]">
            {role.title}
          </p>
          <p data-h-item className="mt-2 text-sm tabular-nums text-bone/70">
            {role.period}
          </p>

          {/* Optional Upchar context block — hidden until Minith supplies details */}
          {hasUpcharContext && (
            <div data-h-item className="mt-8 rounded-xl border border-bone/15 bg-ink-2 p-5">
              {upcharContext.category && (
                <p className="eyebrow text-flare">{upcharContext.category}</p>
              )}
              {upcharContext.description && (
                <p className="mt-2 text-sm leading-relaxed text-bone/80">
                  {upcharContext.description}
                </p>
              )}
              {upcharContext.url && (
                <a
                  href={upcharContext.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-sm font-medium text-bone underline decoration-flare underline-offset-4 hover:text-flare"
                >
                  Visit Upchar ↗
                </a>
              )}
            </div>
          )}

          {/* CarrotKart / LX7 real brand asset */}
          {visual === "commerce" && (
            <div className="relative mt-10 hidden h-[30vh] overflow-hidden rounded-xl border border-bone/15 lg:block">
              <Image
                src="/images/brands/carrotkart-banner.jpg"
                alt="CarrotKart promotional banner"
                fill
                loading="lazy"
                sizes="40vw"
                className="object-cover"
              />
              <div className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-ink/90 px-3 py-2 text-xs text-bone">
                <Image
                  src="/images/brands/lx7-mark.png"
                  alt="LX7 logo"
                  width={90}
                  height={72}
                  loading="lazy"
                  className="h-4 w-auto object-contain"
                />
                <span>Also for LX7</span>
              </div>
            </div>
          )}
        </div>

        <ol className="grid grid-cols-1 gap-x-10 lg:col-span-7 lg:self-center">
          {role.points.map((p, i) => (
            <li data-h-item key={p} className="flex gap-5 border-t border-bone/20 py-6">
              <span className="text-xs font-medium tabular-nums text-flare">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-lg leading-snug text-bone/90 lg:text-[1.25vw]">
                {p}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
