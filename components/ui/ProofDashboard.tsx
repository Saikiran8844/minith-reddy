"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/motion";
import { brands, primaryRoles, profile, proof } from "@/lib/content";
import { scrollToTarget } from "../SmoothScroll";

type Market = {
  id: string;
  code: string;
  name: string;
  region: string;
  role: string;
  angle: number;
  radius: number;
};

const MARKETS: Market[] = [
  {
    id: "telugu",
    code: "TE",
    name: "Telugu",
    region: "Andhra Pradesh & Telangana",
    role: "Regional creator sourcing, outreach & native-language campaign delivery.",
    angle: -38,
    radius: 108,
  },
  {
    id: "tamil",
    code: "TA",
    name: "Tamil",
    region: "Tamil Nadu",
    role: "Product-led creator collaborations across Instagram & Facebook.",
    angle: 42,
    radius: 108,
  },
  {
    id: "kannada",
    code: "KN",
    name: "Kannada",
    region: "Karnataka",
    role: "Creator discovery and relationship building for regional audiences.",
    angle: 132,
    radius: 108,
  },
  {
    id: "hindi",
    code: "HI",
    name: "Hindi",
    region: "Pan-India reach",
    role: "Cross-regional creator outreach extending brand visibility beyond the South.",
    angle: 205,
    radius: 122,
  },
  {
    id: "english",
    code: "EN",
    name: "English",
    region: "Urban & National",
    role: "Brand communication, negotiation, briefs and end-to-end execution.",
    angle: 278,
    radius: 116,
  },
];

const SIGNALS = [
  {
    id: "ig",
    platform: "Instagram Reels",
    title: "Discovery & creator voice",
    detail: "Regional creators telling product stories in their own language.",
    accent: "#ff5a2b",
    icon: "reel",
  },
  {
    id: "fb",
    platform: "Facebook Reels",
    title: "Regional mass reach",
    detail: "Broader community visibility across South Indian audiences.",
    accent: "#c7a27a",
    icon: "share",
  },
  {
    id: "store",
    platform: "Social → Store",
    title: "Product discovery to Shopify",
    detail: "Aligning promotions, collections and product updates with campaigns.",
    accent: "#eee7da",
    icon: "heart",
  },
];

function useCountUp(target: number, duration = 1200) {
  const [val, setVal] = useState(target);
  const started = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setVal(target);
      return;
    }
    if (started.current) return;
    started.current = true;
    const t0 = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return val;
}

function SignalIcon({ kind }: { kind: string }) {
  if (kind === "reel") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M8 5.14v14l11-7-11-7z" />
      </svg>
    );
  }
  if (kind === "share") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

export default function ProofDashboard() {
  const root = useRef<HTMLDivElement>(null);
  const marketCopyRef = useRef<HTMLDivElement>(null);
  const [activeMarket, setActiveMarket] = useState<string>("telugu");
  const [autoCycle, setAutoCycle] = useState<boolean>(true);

  const creatorsTarget = proof.stats.find((s) => s.key === "creators")?.value ?? 1000;
  const creatorsCount = useCountUp(creatorsTarget, 1400);

  // Any real campaign stats filled later in content.ts appear automatically!
  const extraVerifiedStats = proof.stats.filter(
    (s) =>
      s.key !== "creators" &&
      ((typeof s.value === "number" && s.value > 0) ||
        (s.display && s.display.trim().length > 0))
  );

  const selected = MARKETS.find((m) => m.id === activeMarket) ?? MARKETS[0];

  // Gently cycle through the 5 verified language markets
  useEffect(() => {
    if (!autoCycle || prefersReducedMotion()) return;
    const id = setInterval(() => {
      setActiveMarket((prev) => {
        const idx = MARKETS.findIndex((m) => m.id === prev);
        return MARKETS[(idx + 1) % MARKETS.length].id;
      });
    }, 3400);
    return () => clearInterval(id);
  }, [autoCycle]);

  // Safe scroll entrance — uses immediateRender: false so cards are never stuck invisible
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);

      const proofCards = q("[data-proof-card]");
      if (proofCards.length) {
        gsap.fromTo(
          proofCards,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.08,
            ease: "expo.out",
            clearProps: "transform,opacity",
            immediateRender: false,
            scrollTrigger: {
              trigger: root.current,
              start: "top 92%",
              once: true,
            },
          }
        );
      }

      const brandTiles = q("[data-brand-tile]");
      if (brandTiles.length) {
        gsap.fromTo(
          brandTiles,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: "expo.out",
            clearProps: "transform,opacity",
            immediateRender: false,
            scrollTrigger: {
              trigger: q("[data-brand-grid]")[0],
              start: "top 95%",
              once: true,
            },
          }
        );
      }
    },
    { scope: root }
  );

  useGSAP(
    () => {
      if (prefersReducedMotion() || !marketCopyRef.current) return;
      gsap.fromTo(
        marketCopyRef.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: "expo.out" }
      );
    },
    { scope: root, dependencies: [activeMarket] }
  );

  const pickMarket = (id: string) => {
    setAutoCycle(false);
    setActiveMarket(id);
  };

  return (
    <div ref={root} className="mt-8 space-y-5 lg:mt-10">
      {/* 1. HERO CREATOR NETWORK SHOWCASE — Feels like a living talent & campaign hub, NOT accounting software */}
      <div
        data-proof-card
        className="relative overflow-hidden rounded-[2rem] border border-bone/12 bg-ink p-6 text-bone shadow-[0_2.5rem_5rem_-2rem_rgba(14,13,11,0.65)] sm:p-10 lg:p-12"
      >
        {/* Ambient flare aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-[26rem] w-[26rem] rounded-full bg-flare/25 blur-3xl"
          style={{ animation: "glow-pulse 5.5s ease-in-out infinite" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-clay/15 blur-3xl"
          style={{ animation: "glow-pulse 7s ease-in-out infinite reverse" }}
        />

        <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Giant Verified Proof + Active Market Spotlight */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-bone/20 bg-bone/[0.04] px-3.5 py-1.5">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-flare opacity-75 [animation:resume-ping_2s_ease-out_infinite]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-flare" />
              </span>
              <span className="eyebrow text-[0.64rem] text-bone/85">
                Verified creator network
              </span>
            </div>

            <p className="display mt-6 text-[clamp(4.6rem,12vw,8.5rem)] leading-[0.82] text-bone">
              {creatorsCount.toLocaleString("en-IN")}
              <span className="text-flare">+</span>
            </p>
            <p className="serif mt-3 text-3xl italic leading-tight text-bone/90 sm:text-4xl">
              Creators across South India
            </p>

            {/* Active Language Spotlight Card */}
            <div
              ref={marketCopyRef}
              className="mt-8 rounded-2xl border border-bone/12 bg-ink-2/90 p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-flare text-xs font-bold text-ink">
                    {selected.code}
                  </span>
                  <span className="text-base font-semibold text-bone">
                    {selected.name}
                  </span>
                </div>
                <span className="text-xs text-clay">{selected.region}</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-bone/75">
                {selected.role}
              </p>
            </div>

            {/* Interactive Language Chips */}
            <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Select regional language">
              {MARKETS.map((m) => {
                const isActive = m.id === activeMarket;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => pickMarket(m.id)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-300 ${isActive
                        ? "border-flare bg-flare text-ink"
                        : "border-bone/15 text-bone/75 hover:border-bone/40 hover:text-bone"
                      }`}
                  >
                    {m.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Living Orbital Creator Network Radar */}
          <div className="flex items-center justify-center lg:col-span-6">
            <div className="relative aspect-square w-full max-w-[380px]">
              <svg
                viewBox="0 0 340 340"
                className="h-full w-full overflow-visible"
                role="img"
                aria-label="Orbital map showing Minith Reddy's 1,000+ creator network across Telugu, Tamil, Kannada, Hindi, and English"
              >
                <defs>
                  <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#ff5a2b" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#ff5a2b" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Pulsing radar waves */}
                <circle cx="170" cy="170" r="145" fill="none" stroke="#eee7da" strokeOpacity="0.08" strokeDasharray="3 7" className="spin-slow" style={{ transformOrigin: "170px 170px", animationDuration: "38s" }} />
                <circle cx="170" cy="170" r="108" fill="none" stroke="#ff5a2b" strokeOpacity="0.22" strokeWidth="1" />
                <circle cx="170" cy="170" r="68" fill="none" stroke="#eee7da" strokeOpacity="0.14" strokeWidth="1" />
                <circle cx="170" cy="170" r="95" fill="url(#hubGlow)" />

                {/* Connection beams */}
                {MARKETS.map((m) => {
                  const rad = (m.angle * Math.PI) / 180;
                  const x = 170 + Math.cos(rad) * m.radius;
                  const y = 170 + Math.sin(rad) * m.radius;
                  const isActive = m.id === activeMarket;
                  return (
                    <g key={`beam-${m.id}`}>
                      <line
                        x1="170"
                        y1="170"
                        x2={x}
                        y2={y}
                        stroke={isActive ? "#ff5a2b" : "#eee7da"}
                        strokeOpacity={isActive ? 0.85 : 0.18}
                        strokeWidth={isActive ? 2 : 1}
                        className="transition-all duration-500"
                      />
                      {isActive && (
                        <line
                          x1="170"
                          y1="170"
                          x2={x}
                          y2={y}
                          stroke="#eee7da"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeDasharray="10 38"
                          style={{ animation: "dash-flow 1.4s linear infinite" }}
                        />
                      )}
                    </g>
                  );
                })}

                {/* Center verified hub */}
                <circle cx="170" cy="170" r="42" fill="#ff5a2b" />
                <circle cx="170" cy="170" r="50" fill="none" stroke="#ff5a2b" strokeOpacity="0.35" style={{ animation: "resume-ping 2.4s ease-out infinite", transformOrigin: "170px 170px" }} />
                <text x="170" y="165" textAnchor="middle" dominantBaseline="middle" className="fill-ink text-[20px] font-extrabold">
                  1K+
                </text>
                <text x="170" y="182" textAnchor="middle" dominantBaseline="middle" className="fill-ink text-[8px] font-semibold uppercase tracking-[0.14em]">
                  Creators
                </text>

                {/* Interactive Language Orbit Nodes */}
                {MARKETS.map((m) => {
                  const rad = (m.angle * Math.PI) / 180;
                  const x = 170 + Math.cos(rad) * m.radius;
                  const y = 170 + Math.sin(rad) * m.radius;
                  const isActive = m.id === activeMarket;
                  return (
                    <g
                      key={m.id}
                      onClick={() => pickMarket(m.id)}
                      onMouseEnter={() => pickMarket(m.id)}
                      className="cursor-pointer"
                    >
                      {isActive && (
                        <circle
                          cx={x}
                          cy={y}
                          r="27"
                          fill="#ff5a2b"
                          fillOpacity="0.22"
                          style={{ animation: "resume-ping 2s ease-out infinite", transformOrigin: `${x}px ${y}px` }}
                        />
                      )}
                      <circle
                        cx={x}
                        cy={y}
                        r={isActive ? 25 : 21}
                        fill={isActive ? "#eee7da" : "#171512"}
                        stroke={isActive ? "#ff5a2b" : "#eee7da"}
                        strokeOpacity={isActive ? 1 : 0.35}
                        strokeWidth={isActive ? 2.5 : 1.2}
                        className="transition-all duration-300"
                      />
                      <text
                        x={x}
                        y={y - 3}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className={`text-[11px] font-bold ${isActive ? "fill-ink" : "fill-bone"}`}
                      >
                        {m.code}
                      </text>
                      <text
                        x={x}
                        y={y + 8.5}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className={`text-[6.2px] ${isActive ? "fill-ink/75" : "fill-bone/65"}`}
                      >
                        {m.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* 2. SOCIAL SIGNAL CARDS — Visual Reels, Shares & Product Discovery Pulse (no fake numbers!) */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
        {SIGNALS.map((sig, i) => (
          <div
            key={sig.id}
            data-proof-card
            className="group relative overflow-hidden rounded-[1.5rem] border border-ink/15 bg-ink p-6 text-bone"
          >
            {/* Ambient animated sheen */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-bone/[0.06] to-transparent"
              style={{ animation: `scan-sweep ${4.2 + i * 0.6}s ease-in-out infinite` }}
            />

            <div className="relative flex items-center justify-between">
              <span className="eyebrow text-[0.65rem] text-bone/70">
                {sig.platform}
              </span>
              <span
                className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-transform duration-500 ease-[var(--ease-expo)] group-hover:scale-110"
                style={{ background: sig.accent }}
              >
                <SignalIcon kind={sig.icon} />
              </span>
            </div>

            <h3 className="serif mt-5 text-2xl italic leading-snug text-bone sm:text-3xl">
              {sig.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-bone/75">
              {sig.detail}
            </p>

            {/* Pure atmospheric social rhythm waveform */}
            <div className="mt-6 flex h-8 items-end gap-1.5" aria-hidden="true">
              {Array.from({ length: 16 }).map((_, idx) => {
                const height = 24 + ((idx * 23 + i * 17) % 72);
                return (
                  <span
                    key={idx}
                    className="flex-1 rounded-full transition-all duration-700"
                    style={{
                      height: `${height}%`,
                      background: sig.accent,
                      opacity: 0.25 + ((idx + i) % 4) * 0.2,
                      animation: `float-y ${2.2 + (idx % 5) * 0.35}s ease-in-out infinite`,
                      animationDelay: `${idx * 0.08}s`,
                    }}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* 3. REAL BRAND PROOF GALLERY (using actual brand assets — no placeholder "U" logo) */}
      <div data-brand-grid className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
        {brands.map((b) => {
          const isCarrot = b.name === "CarrotKart";
          const isUpchar = b.name === "Upchar";
          const role = isUpchar
            ? primaryRoles.find((r) => r.id === "upchar")
            : primaryRoles.find((r) => r.id === "carrotkart");

          return (
            <button
              key={b.name}
              data-brand-tile
              type="button"
              onClick={() => scrollToTarget("#experience")}
              className="group relative flex min-h-[15rem] flex-col justify-between overflow-hidden rounded-[1.5rem] border border-ink/15 bg-bone-2 p-6 text-left transition-colors duration-300 hover:border-ink/45 hover:shadow-[0_1.5rem_3rem_-1.5rem_rgba(14,13,11,0.3)]"
            >
              {/* Real CarrotKart banner backdrop */}
              {isCarrot && (
                <>
                  <Image
                    src="/images/brands/carrotkart-banner.jpg"
                    alt="CarrotKart promotional banner"
                    fill
                    loading="lazy"
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover opacity-[0.16] transition-all duration-700 group-hover:scale-105 group-hover:opacity-[0.26]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bone-2 via-bone-2/85 to-bone-2/60" aria-hidden="true" />
                </>
              )}

              <div className="relative z-10 flex items-center justify-between gap-3">
                <div className="flex h-11 items-center gap-3">
                  {b.logo ? (
                    <Image
                      src={b.logo}
                      alt={`${b.name} logo`}
                      width={b.logoW}
                      height={b.logoH}
                      loading="lazy"
                      className="h-9 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <span className="display display-wide text-2xl text-ink">
                      {b.name}
                    </span>
                  )}
                </div>
                <span className="text-xs font-medium tabular-nums text-muted">
                  {role?.period ?? ""}
                </span>
              </div>

              <div className="relative z-10 mt-8">
                <p className="display text-3xl text-ink">{b.name}</p>
                <p className="mt-1.5 text-sm text-ink/75">{b.note}</p>
                <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                  See role details
                  <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                    →
                  </span>
                </p>
              </div>

              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-flare transition-transform duration-500 ease-[var(--ease-expo)] group-hover:scale-x-100"
              />
            </button>
          );
        })}
      </div>

      {/* 4. AUTOMATIC VERIFIED KPI ROW — only renders once Minith adds real numbers in lib/content.ts */}
      {extraVerifiedStats.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {extraVerifiedStats.map((s) => (
            <div
              key={s.key}
              className="rounded-2xl border border-ink/15 bg-ink p-6 text-bone"
            >
              <p className="display text-5xl text-flare">{s.display}</p>
              <p className="mt-2 text-base font-medium">{s.label}</p>
              {s.detail && <p className="mt-1 text-xs text-bone/70">{s.detail}</p>}
            </div>
          ))}
        </div>
      )}

      {/* Subtle verified summary line */}
      <p className="pt-1 text-center text-xs text-muted">
        Verified footprint: {profile.languages.map((l) => l.name).join(" · ")}.
      </p>
    </div>
  );
}
