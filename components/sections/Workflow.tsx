"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/motion";
import { workflow } from "@/lib/content";
import Artifact from "../ui/Artifacts";

const AUTO_MS = 3800;

export default function Workflow() {
  const root = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLSpanElement>(null);
  const verbRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const artWrapRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);

  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const [hovered, setHovered] = useState(false);

  const total = workflow.length;
  const current = workflow[active];
  const isPlaying = autoPlay && inView && !hovered;

  // Detect visibility so auto-play kicks in naturally once visitor reaches Workflow
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      setAutoPlay(false);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Auto-cycle with smooth GSAP progress sweep
  useEffect(() => {
    if (!isPlaying || prefersReducedMotion()) return;
    const bar = progressBarRef.current;
    let tween: gsap.core.Tween | null = null;
    if (bar) {
      gsap.set(bar, { scaleX: 0, transformOrigin: "left center" });
      tween = gsap.to(bar, {
        scaleX: 1,
        duration: AUTO_MS / 1000,
        ease: "none",
      });
    }
    const id = setTimeout(() => {
      setActive((i) => (i + 1) % total);
    }, AUTO_MS);
    return () => {
      clearTimeout(id);
      tween?.kill();
    };
  }, [isPlaying, active, total]);

  // Entrance + desktop pointer 3D tilt & spotlight glare
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);

      gsap.from(q("[data-step-pill]"), {
        y: 34,
        rotateX: -35,
        opacity: 0,
        duration: 0.85,
        stagger: 0.05,
        ease: "back.out(1.4)",
        transformPerspective: 700,
        scrollTrigger: {
          trigger: q("[data-step-rail]")[0],
          start: "top 86%",
          once: true,
        },
      });

      gsap.fromTo(
        q("[data-stage-frame]"),
        { clipPath: "inset(8% 3% 8% 3% round 1.75rem)", scale: 0.96 },
        {
          clipPath: "inset(0% 0% 0% 0% round 1.75rem)",
          scale: 1,
          duration: 1.05,
          ease: "expo.out",
          scrollTrigger: {
            trigger: q("[data-stage-frame]")[0],
            start: "top 86%",
            once: true,
          },
        }
      );

      const card = cardRef.current;
      const spot = spotRef.current;
      if (card && window.matchMedia("(pointer: fine)").matches) {
        const rx = gsap.quickTo(card, "rotationX", { duration: 0.5, ease: "power3.out" });
        const ry = gsap.quickTo(card, "rotationY", { duration: 0.5, ease: "power3.out" });
        const sx = spot ? gsap.quickTo(spot, "x", { duration: 0.35, ease: "power3.out" }) : null;
        const sy = spot ? gsap.quickTo(spot, "y", { duration: 0.35, ease: "power3.out" }) : null;

        const onMove = (e: PointerEvent) => {
          const b = card.getBoundingClientRect();
          const px = e.clientX - b.left;
          const py = e.clientY - b.top;
          ry((px / b.width - 0.5) * 10);
          rx(-(py / b.height - 0.5) * 10);
          sx?.(px - 160);
          sy?.(py - 160);
        };
        const onLeave = () => {
          rx(0);
          ry(0);
        };
        card.addEventListener("pointermove", onMove);
        card.addEventListener("pointerleave", onLeave);
        return () => {
          card.removeEventListener("pointermove", onMove);
          card.removeEventListener("pointerleave", onLeave);
        };
      }
    },
    { scope: root }
  );

  // Dramatic kinetic GSAP choreography on every step transition
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      // Step badge pop
      if (numRef.current) {
        tl.fromTo(
          numRef.current,
          { scale: 0.6, rotation: -12, opacity: 0 },
          { scale: 1, rotation: 0, opacity: 1, duration: 0.55, ease: "back.out(2.2)" },
          0
        );
      }

      // Per-letter 3D flip cascade on the giant step verb
      if (verbRef.current) {
        const chars = verbRef.current.querySelectorAll("[data-char]");
        if (chars.length) {
          tl.fromTo(
            chars,
            { yPercent: 105, rotateX: -75, opacity: 0, transformPerspective: 800 },
            {
              yPercent: 0,
              rotateX: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.032,
              ease: "back.out(1.5)",
            },
            0.03
          );
        }
      }

      // Description slide-up
      if (descRef.current) {
        tl.fromTo(
          descRef.current,
          { y: 20, opacity: 0, filter: "blur(6px)" },
          { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.55 },
          0.16
        );
      }

      // Artifact dramatic 3D card flip + clip reveal + inner micro-choreography
      if (artWrapRef.current) {
        tl.fromTo(
          artWrapRef.current,
          {
            opacity: 0,
            scale: 0.86,
            rotateY: 22,
            y: 28,
            clipPath: "inset(18% 8% 18% 8% round 1.2rem)",
            transformPerspective: 1000,
          },
          {
            opacity: 1,
            scale: 1,
            rotateY: 0,
            y: 0,
            clipPath: "inset(0% 0% 0% 0% round 1.2rem)",
            duration: 0.78,
            ease: "back.out(1.3)",
          },
          0.05
        );

        const bits = artWrapRef.current.querySelectorAll("[data-art-bit]");
        if (bits.length) {
          tl.fromTo(
            bits,
            { y: 18, scale: 0.9, opacity: 0 },
            { y: 0, scale: 1, opacity: 1, duration: 0.5, stagger: 0.045, ease: "back.out(1.6)" },
            0.22
          );
        }

        const fills = artWrapRef.current.querySelectorAll("[data-art-fill]");
        if (fills.length) {
          tl.fromTo(
            fills,
            { scaleX: 0, transformOrigin: "left center" },
            { scaleX: 1, duration: 0.75, stagger: 0.06, ease: "expo.out" },
            0.26
          );
        }

        const lines = artWrapRef.current.querySelectorAll("[data-art-line]");
        if (lines.length) {
          tl.fromTo(
            lines,
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 0.8, stagger: 0.05, ease: "power2.out" },
            0.2
          );
        }
      }

      // Orbit arc angle sync
      const arc = stageRef.current?.querySelector<SVGCircleElement>("[data-orbit-arc]");
      if (arc) {
        const circ = 2 * Math.PI * 145;
        const targetOffset = circ * (1 - (active + 1) / total);
        tl.to(arc, { strokeDashoffset: targetOffset, duration: 0.8, ease: "expo.out" }, 0);
      }

      // Rail progress line
      const fill = root.current?.querySelector<HTMLElement>("[data-rail-progress]");
      if (fill) {
        tl.to(fill, { scaleX: total > 1 ? active / (total - 1) : 1, duration: 0.7, ease: "expo.out" }, 0);
      }
    },
    { scope: root, dependencies: [active] }
  );

  const selectStep = (i: number) => setActive(i);

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      selectStep((idx + 1) % total);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectStep((idx - 1 + total) % total);
    }
  };

  const orbitCirc = 2 * Math.PI * 145;

  return (
    <section
      id="workflow"
      ref={root}
      className="relative z-10 overflow-x-clip bg-bone text-ink"
      aria-label="Campaign workflow"
    >
      <div className="px-gutter py-14 sm:py-16 lg:py-20">
        {/* Header */}
        <div className="mb-6 flex items-center gap-4 text-ink/75">
          <span className="eyebrow">(04) — Workflow</span>
          <span data-reveal="rule" className="rule flex-1" />
        </div>

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 data-reveal="lines" className="display text-[13vw] sm:text-[8.5vw] lg:text-[5.8vw]">
            Eight steps,{" "}
            <em className="serif font-normal normal-case italic text-flare">
              end to end
            </em>
          </h2>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setAutoPlay((p) => !p)}
              aria-pressed={autoPlay}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-300 ${
                autoPlay
                  ? "border-ink bg-ink text-bone shadow-lg"
                  : "border-ink/25 text-ink hover:border-ink"
              }`}
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                {isPlaying && (
                  <span className="absolute inline-flex h-full w-full rounded-full bg-flare opacity-75 [animation:resume-ping_1.6s_ease-out_infinite]" />
                )}
                <span
                  className={`relative inline-flex h-2 w-2 rounded-full ${
                    autoPlay ? "bg-flare" : "bg-ink/40"
                  }`}
                />
              </span>
              {autoPlay ? (hovered ? "Paused on hover" : "Live tour") : "Auto-play"}
            </button>

            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Previous workflow step"
                onClick={() => selectStep((active - 1 + total) % total)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/25 text-ink transition-all hover:scale-105 hover:border-ink hover:bg-ink hover:text-bone active:scale-95"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next workflow step"
                onClick={() => selectStep((active + 1) % total)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/25 text-ink transition-all hover:scale-105 hover:border-ink hover:bg-ink hover:text-bone active:scale-95"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Connected Horizontal Step Rail with Traveling Light Beam */}
        <div data-step-rail className="relative mt-10 lg:mt-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-4 right-4 top-6 hidden h-[2px] overflow-hidden bg-ink/15 lg:block"
          >
            <div
              data-rail-progress
              className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-clay via-flare to-flare"
            />
            <span
              className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-bone to-transparent opacity-80"
              style={{ animation: "rail-beam 3.2s ease-in-out infinite" }}
            />
          </div>

          <div
            role="tablist"
            aria-label="Campaign workflow steps"
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8"
          >
            {workflow.map((s, i) => {
              const isActive = i === active;
              const isPast = i < active;
              return (
                <button
                  key={s.key}
                  data-step-pill
                  role="tab"
                  type="button"
                  id={`wf-tab-${s.key}`}
                  aria-selected={isActive}
                  aria-controls={`wf-panel-${s.key}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => selectStep(i)}
                  onKeyDown={(e) => handleKeyDown(e, i)}
                  className={`group relative flex flex-col items-start overflow-hidden rounded-2xl border p-3.5 text-left transition-all duration-300 ${
                    isActive
                      ? "-translate-y-1 border-ink bg-ink text-bone shadow-[0_1.2rem_2.4rem_-1rem_rgba(255,90,43,0.45)]"
                      : isPast
                        ? "border-flare/45 bg-bone-2 text-ink hover:-translate-y-0.5 hover:border-ink/40"
                        : "border-ink/15 bg-bone text-ink/80 hover:-translate-y-0.5 hover:border-ink/40 hover:bg-bone-2"
                  }`}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-bone/15 to-transparent"
                      style={{ animation: "scan-sweep 2.6s ease-in-out infinite" }}
                    />
                  )}
                  <span
                    className={`relative mb-2 inline-flex h-6 w-6 items-center justify-center rounded-full text-[0.68rem] font-bold tabular-nums transition-all duration-300 ${
                      isActive
                        ? "bg-flare text-ink scale-110"
                        : isPast
                          ? "bg-flare/20 text-ink"
                          : "bg-ink/10 text-ink/75"
                    }`}
                  >
                    {s.key}
                  </span>
                  <span className="relative text-sm font-semibold leading-tight">
                    {s.verb}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cinematic Stage Showcase */}
        <div
          ref={stageRef}
          data-stage-frame
          role="tabpanel"
          id={`wf-panel-${current.key}`}
          aria-labelledby={`wf-tab-${current.key}`}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="relative mt-6 overflow-hidden rounded-[1.75rem] border border-ink/15 bg-ink text-bone shadow-[0_2.5rem_5rem_-2rem_rgba(14,13,11,0.65)]"
        >
          {/* Auto-play top sweep progress bar */}
          <span
            ref={progressBarRef}
            aria-hidden="true"
            className="absolute inset-x-0 top-0 z-20 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-clay via-flare to-bone"
          />

          {/* Breathing ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-flare/30 blur-3xl"
            style={{ animation: "glow-pulse 5s ease-in-out infinite" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-clay/20 blur-3xl"
            style={{ animation: "glow-pulse 6.5s ease-in-out infinite reverse" }}
          />

          <div className="relative grid grid-cols-1 items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-12">
            {/* Left: Per-letter 3D Kinetic Details */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span
                  ref={numRef}
                  className="inline-flex items-center gap-1.5 rounded-full bg-flare px-3.5 py-1 text-xs font-bold tabular-nums text-ink"
                >
                  {current.key} / 0{total}
                </span>
                <span className="eyebrow text-[0.65rem] text-bone/70">
                  Step {active + 1} · {isPlaying ? "Playing" : "Ready"}
                </span>
              </div>

              <div className="mt-6 overflow-hidden py-1" style={{ perspective: "900px" }}>
                <h3
                  key={current.key}
                  ref={verbRef}
                  aria-label={current.verb}
                  className="display flex flex-wrap text-[clamp(3.2rem,8vw,6.2rem)] leading-[0.9] text-bone"
                >
                  {current.verb.split("").map((ch, idx) => (
                    <span
                      key={idx}
                      data-char
                      aria-hidden="true"
                      className="inline-block will-change-transform"
                    >
                      {ch === " " ? "\u00A0" : ch}
                    </span>
                  ))}
                </h3>
              </div>

              <p
                ref={descRef}
                className="mt-5 max-w-md text-lg leading-relaxed text-bone/85 will-change-transform sm:text-xl"
              >
                {current.line}
              </p>

              {/* Step progress bar + Next CTA */}
              <div className="mt-9 space-y-4 border-t border-bone/12 pt-5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {workflow.map((s, i) => (
                    <button
                      key={s.key}
                      type="button"
                      tabIndex={-1}
                      onClick={() => selectStep(i)}
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        i === active
                          ? "w-10 bg-flare shadow-[0_0_12px_rgba(255,90,43,0.7)]"
                          : i < active
                            ? "w-3 bg-clay/80"
                            : "w-2 bg-bone/25 hover:bg-bone/50"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em]">
                  <span className="text-bone/55">
                    {Math.round(((active + 1) / total) * 100)}% complete
                  </span>
                  <button
                    type="button"
                    onClick={() => selectStep((active + 1) % total)}
                    className="font-semibold text-flare transition-transform hover:translate-x-1"
                  >
                    Next: {workflow[(active + 1) % total].verb} →
                  </button>
                </div>
              </div>
            </div>

            {/* Right: 3D Perspective Stage with Orbital Ring, Sheen & Floating Artifact */}
            <div className="lg:col-span-7" style={{ perspective: "1200px" }}>
              <div
                ref={cardRef}
                className="relative flex min-h-[310px] items-center justify-center overflow-hidden rounded-2xl border border-bone/15 bg-[#12100e] p-6 text-[2.45vw] will-change-transform sm:min-h-[360px] sm:p-8 sm:text-[1.35vw] lg:min-h-[410px] lg:text-[0.84vw]"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Mouse-tracking spotlight glare */}
                <div
                  ref={spotRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 h-80 w-80 rounded-full bg-flare/20 opacity-0 blur-3xl transition-opacity duration-300 lg:opacity-70"
                />

                {/* Grid backdrop */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, #eee7da 1px, transparent 1px), linear-gradient(to bottom, #eee7da 1px, transparent 1px)",
                    backgroundSize: "34px 34px",
                  }}
                />

                {/* Rotating Orbital Progress Ring */}
                <svg
                  viewBox="0 0 340 340"
                  aria-hidden="true"
                  className="pointer-events-none absolute h-[86%] max-h-[360px] w-auto opacity-80"
                >
                  <circle
                    cx="170"
                    cy="170"
                    r="145"
                    fill="none"
                    stroke="#eee7da"
                    strokeOpacity="0.08"
                    strokeWidth="1.5"
                    strokeDasharray="6 8"
                    className="spin-slow"
                    style={{ transformOrigin: "170px 170px" }}
                  />
                  <circle
                    data-orbit-arc
                    cx="170"
                    cy="170"
                    r="145"
                    fill="none"
                    stroke="#ff5a2b"
                    strokeOpacity="0.65"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray={orbitCirc}
                    strokeDashoffset={orbitCirc * (1 - (active + 1) / total)}
                    transform="rotate(-90 170 170)"
                  />
                  {/* Orbiting spark dot */}
                  <g className="spin-slow" style={{ transformOrigin: "170px 170px", animationDuration: "14s" }}>
                    <circle cx="170" cy="25" r="4.5" fill="#ff5a2b" />
                    <circle cx="170" cy="25" r="10" fill="#ff5a2b" fillOpacity="0.25" />
                  </g>
                </svg>

                {/* Subtle shimmer sweep */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-bone/[0.06] to-transparent"
                  style={{ animation: "scan-sweep 4.5s ease-in-out infinite" }}
                />

                {/* Ghost watermark */}
                <p
                  aria-hidden="true"
                  className="display pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center text-[18vw] leading-none text-bone/[0.04] lg:text-[9.5vw]"
                >
                  {current.verb}
                </p>

                {/* Gently levitating Artifact */}
                <div
                  className="relative z-10 flex w-full items-center justify-center"
                  style={{ animation: "float-y 4.8s ease-in-out infinite" }}
                >
                  <div
                    key={current.key}
                    ref={artWrapRef}
                    className="flex w-full items-center justify-center will-change-transform"
                  >
                    <Artifact kind={current.artifact} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
