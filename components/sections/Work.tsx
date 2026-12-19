"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/motion";
import {
  brands,
  caseStudies,
  featuredCampaign,
  profile,
  proof,
  sampleShortlist,
  workGallery,
  workflow,
  type CaseStudy,
  type WorkGalleryItem,
} from "@/lib/content";

type LangFilter = "All" | "Collab" | "Telugu" | "Tamil" | "Kannada" | "Pan-India";

const LANG_FILTERS: LangFilter[] = ["All", "Collab", "Telugu", "Tamil", "Kannada", "Pan-India"];

function PlatformIcon({ platform }: { platform: WorkGalleryItem["platform"] }) {
  if (platform === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (platform === "YouTube") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.1V8.9l5.2 3.1-5.2 3.1z" />
      </svg>
    );
  }
  if (platform === "Facebook") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.6V3.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V10H7.6v3h2.7v8h3.2z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </svg>
  );
}

export default function Work() {
  const root = useRef<HTMLElement>(null);
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [langFilter, setLangFilter] = useState<LangFilter>("All");

  const tags = profile.tagline.split(" • ");
  const creatorsStat = proof.stats.find((s) => s.key === "creators");

  const verifiedStrip = [
    {
      value: `${(creatorsStat?.value ?? 1000).toLocaleString("en-IN")}+`,
      label: "Active creators",
      sub: "South India regional network",
      accent: true,
    },
    {
      value: String(profile.languages.length).padStart(2, "0"),
      label: "Languages",
      sub: "Telugu · Tamil · Kannada · Hindi · English",
    },
    {
      value: String(brands.length).padStart(2, "0"),
      label: "Brands",
      sub: "Upchar · CarrotKart · LX7 House",
    },
    {
      value: String(workflow.length).padStart(2, "0"),
      label: "Workflow steps",
      sub: "Discover → Grow, end to end",
    },
  ];

  const filteredCreators =
    langFilter === "All"
      ? sampleShortlist.creators
      : sampleShortlist.creators.filter((c) => c.language === langFilter);

  useEffect(() => {
    if (!selectedCase) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCase(null);
    };
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    window.__lenis?.stop();
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.__lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedCase]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);

      const blocks = q("[data-work-reveal]");
      if (blocks.length) {
        gsap.fromTo(
          blocks,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.07,
            ease: "expo.out",
            clearProps: "transform,opacity",
            immediateRender: false,
            scrollTrigger: { trigger: root.current, start: "top 88%", once: true },
          }
        );
      }
    },
    { scope: root }
  );

  const brandForCase = (name: string) =>
    brands.find((b) => b.name.toLowerCase() === name.toLowerCase());

  return (
    <section
      id="work"
      ref={root}
      className="relative z-10 bg-bone text-ink"
      aria-label="Proof and work"
    >
      {/* Single marquee ticker on the entire page */}
      <div className="overflow-hidden border-b border-ink/15 py-5" aria-hidden="true">
        <div className="marquee-track flex w-max whitespace-nowrap">
          {[0, 1].map((k) => (
            <div key={k} className="flex">
              {[...tags, ...tags].map((t, i) => (
                <span
                  key={`${k}-${i}`}
                  className="display flex items-center px-6 text-[8vw] sm:text-[5vw] lg:text-[3.8vw]"
                >
                  {t}
                  <span className="ml-12 inline-block h-[0.2em] w-[0.2em] rounded-full bg-flare" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="px-gutter py-14 sm:py-16 lg:py-20">
        {/* Header */}
        <div className="mb-8 flex items-center gap-4 text-ink/75">
          <span className="eyebrow">(02) — Proof &amp; Work</span>
          <span data-reveal="rule" className="rule flex-1" />
          <span className="eyebrow hidden sm:inline">South India · 5 Languages</span>
        </div>

        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <h2 data-reveal="lines" className="display text-[13vw] leading-[0.88] sm:text-[8.5vw] lg:text-[6vw]">
            Proof &amp;{" "}
            <em className="serif font-normal normal-case italic text-flare">
              Work.
            </em>
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-ink/75 sm:text-base lg:text-right">
            Active South India creator reach, real brand work, live social channels, and a benchmark creator shortlist.
          </p>
        </div>

        {/* BAND 1: Clean Verified Fact Strip (zero stale filler) */}
        <div
          data-work-reveal
          className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-[1.5rem] border border-bone/10 bg-bone/10 lg:grid-cols-4"
        >
          {verifiedStrip.map((item) => (
            <div key={item.label} className="bg-ink p-5 text-bone sm:p-6">
              <p
                className={`display text-[clamp(2.4rem,4.6vw,4.1rem)] leading-[0.88] ${
                  item.accent ? "text-flare" : "text-bone"
                }`}
              >
                {item.value}
              </p>
              <p className="mt-2.5 text-sm font-semibold text-bone">{item.label}</p>
              <p className="mt-0.5 text-xs text-bone/65">{item.sub}</p>
            </div>
          ))}
        </div>

        {/* BAND 1B: Featured Real Campaign Proof (myUpchar YouTube) */}
        <div
          data-work-reveal
          className="mt-6 overflow-hidden rounded-[1.5rem] border border-ink/15 bg-ink text-bone shadow-[0_1.5rem_3.5rem_-1.5rem_rgba(14,13,11,0.45)]"
        >
          <div className="grid grid-cols-1 items-center gap-6 p-5 sm:p-6 lg:grid-cols-12 lg:gap-8 lg:p-8">
            {/* Real YouTube Video Thumbnail (lazy-loaded, no heavy iframe) */}
            <a
              href={featuredCampaign.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Watch ${featuredCampaign.title} on YouTube`}
              className="group relative block aspect-video w-full overflow-hidden rounded-2xl border border-bone/15 bg-ink-2 lg:col-span-5"
            >
              <Image
                src={featuredCampaign.thumbnail}
                alt="myUpchar YouTube campaign video thumbnail"
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent" aria-hidden="true" />
              <span className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-flare text-ink shadow-xl transition-transform duration-300 group-hover:scale-110">
                <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span className="absolute bottom-3 left-3 rounded-full bg-ink/85 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-bone backdrop-blur-sm">
                {featuredCampaign.platform} · Live video ↗
              </span>
            </a>

            {/* Real Campaign Outcome Metrics */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="eyebrow text-[0.65rem] text-flare">
                  Featured live campaign
                </span>
                <span className="rounded-full border border-bone/15 px-3 py-1 text-[0.65rem] font-medium text-bone/75">
                  {featuredCampaign.brand} · {featuredCampaign.platform}
                </span>
              </div>

              <h3 className="serif mt-3 text-3xl italic leading-tight text-bone sm:text-4xl">
                {featuredCampaign.title}
              </h3>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {featuredCampaign.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-bone/12 bg-ink-2 p-3.5 sm:p-4"
                  >
                    <p className="display text-3xl text-flare sm:text-4xl">
                      {m.value}
                    </p>
                    <p className="mt-1.5 text-xs leading-snug text-bone/80">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-bone/65">{featuredCampaign.note}</p>
                <a
                  href={featuredCampaign.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-flare px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-bone"
                >
                  Watch campaign ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* BAND 2: Brand Work & Case Studies (3 clean unified cards) */}
        {caseStudies.length > 0 && (
          <div data-work-reveal className="mt-10 lg:mt-12">
            <div className="mb-5 flex items-center gap-4">
              <p className="eyebrow text-ink/75">Brand Work &amp; Case Studies</p>
              <span className="h-px flex-1 bg-ink/15" />
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              {caseStudies.map((cs) => {
                const brand = brandForCase(cs.brand);
                const isCarrot = cs.brand.toLowerCase() === "carrotkart";
                const linkUrl = brand?.url || cs.media?.[0]?.href;
                return (
                  <article
                    key={cs.id}
                    id={cs.id}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-[1.5rem] border border-ink/15 bg-bone-2 p-6 transition-colors duration-300 hover:border-ink/45"
                  >
                    {isCarrot && (
                      <>
                        <Image
                          src="/images/brands/carrotkart-banner.jpg"
                          alt="CarrotKart promotional banner"
                          fill
                          loading="lazy"
                          sizes="(min-width: 1024px) 33vw, 100vw"
                          className="object-cover opacity-[0.12] transition-opacity duration-500 group-hover:opacity-[0.22]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-bone-2 via-bone-2/90 to-bone-2/70" aria-hidden="true" />
                      </>
                    )}

                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex h-9 items-center gap-2.5">
                          {brand?.logo ? (
                            <Image
                              src={brand.logo}
                              alt={`${brand.name} logo`}
                              width={brand.logoW}
                              height={brand.logoH}
                              loading="lazy"
                              className="h-8 w-auto object-contain"
                            />
                          ) : (
                            <span className="display display-wide text-xl text-ink">
                              {cs.brand}
                            </span>
                          )}
                        </div>
                        <span className="text-[0.7rem] font-medium tabular-nums text-muted">
                          {cs.timeline}
                        </span>
                      </div>

                      <p className="eyebrow mt-4 text-[0.62rem] text-muted">
                        {cs.category}
                      </p>
                      <h3 className="display mt-1.5 text-3xl text-ink">
                        {cs.brand}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-ink/80">
                        <span className="font-semibold text-ink">Goal: </span>
                        {cs.goal}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-ink/80">
                        <span className="font-semibold text-ink">Outcome: </span>
                        {cs.result}
                      </p>
                    </div>

                    <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-ink/15 pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedCase(cs)}
                        className="text-xs font-semibold uppercase tracking-[0.12em] text-ink underline decoration-flare decoration-2 underline-offset-4 hover:text-ink/70"
                      >
                        Full breakdown →
                      </button>
                      {linkUrl && (
                        <a
                          href={linkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full border border-ink/25 bg-bone px-3 py-1 text-[0.7rem] font-medium text-ink transition-colors hover:bg-ink hover:text-bone"
                        >
                          Visit ↗
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* BAND 3: Official Brand Channels Strip */}
        {workGallery.length > 0 && (
          <div data-work-reveal className="mt-10 lg:mt-12">
            <div className="mb-4 flex items-center gap-4">
              <p className="eyebrow text-ink/75">Official Channels &amp; Live Links</p>
              <span className="h-px flex-1 bg-ink/15" />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
              {workGallery.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-ink/15 bg-ink p-4 text-bone transition-colors duration-300 hover:border-flare"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-flare">
                      <PlatformIcon platform={item.platform} />
                      <span className="text-[0.65rem] font-semibold uppercase tracking-[0.12em]">
                        {item.platform}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-xs text-bone/60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-flare"
                    >
                      ↗
                    </span>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm font-semibold text-bone">{item.title}</p>
                    {item.handle && (
                      <p className="mt-0.5 truncate text-xs text-clay">{item.handle}</p>
                    )}
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* BAND 4: Scrollable Creator Shortlist Table (fits 5 rows cleanly, scrolls for all 12) */}
        {sampleShortlist.creators.length > 0 && (
          <div data-work-reveal className="mt-10 lg:mt-12">
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-[0.64rem] text-muted">
                  {sampleShortlist.label}
                </p>
                <h3 className="serif mt-1 text-2xl italic text-ink sm:text-3xl">
                  {sampleShortlist.brand}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter creators by language">
                {LANG_FILTERS.map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setLangFilter(lang)}
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                      langFilter === lang
                        ? "border-ink bg-ink text-bone"
                        : "border-ink/20 text-ink/80 hover:border-ink/50"
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-ink/15 bg-bone-2">
              <div className="max-h-[322px] overflow-auto">
                <table className="w-full min-w-[740px] border-collapse text-left text-sm">
                  <thead className="sticky top-0 z-10 bg-ink text-bone">
                    <tr className="h-[42px]">
                      <th className="px-4 py-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.12em]">Handle</th>
                      <th className="px-4 py-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.12em]">Platform</th>
                      <th className="px-4 py-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.12em]">Language</th>
                      <th className="px-4 py-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.12em]">Niche</th>
                      <th className="px-4 py-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.12em]">Followers</th>
                      <th className="px-4 py-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.12em]">Why they fit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink/10">
                    {filteredCreators.map((c) => (
                      <tr key={c.handle} className="h-[56px] transition-colors hover:bg-bone">
                        <td className="px-4 py-2.5 font-semibold whitespace-nowrap">
                          <a
                            href={c.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-ink underline decoration-flare/70 underline-offset-4 hover:text-flare"
                          >
                            {c.handle}
                            <span aria-hidden="true" className="text-[0.7rem]">↗</span>
                          </a>
                        </td>
                        <td className="px-4 py-2.5 text-ink/80 whitespace-nowrap">{c.platform}</td>
                        <td className="px-4 py-2.5 whitespace-nowrap">
                          <span className="rounded-full border border-ink/15 bg-bone px-2.5 py-0.5 text-[0.7rem] font-medium text-ink">
                            {c.language}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 text-ink/85 whitespace-nowrap">{c.niche}</td>
                        <td className="px-4 py-2.5 font-medium tabular-nums text-ink whitespace-nowrap">
                          {c.followers}
                        </td>
                        <td className="px-4 py-2.5 text-xs leading-snug text-ink/75">
                          {c.whyTheyFit}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-ink/15 bg-bone px-4 py-2 text-xs text-muted">
                <span>
                  Showing <strong className="text-ink">{filteredCreators.length}</strong> creators
                  {filteredCreators.length > 5 ? " · Scroll table to view all" : ""}
                </span>
                <span>Approx. public follower counts</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Accessible Case Study Modal rendered in a portal so it sits above Nav/grain */}
      {selectedCase &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-modal-title"
            data-lenis-prevent
            className="fixed inset-0 z-[120] flex items-center justify-center bg-ink/85 p-4 backdrop-blur-md sm:p-6 [animation:fadeIn_.2s_ease-out]"
            onClick={() => setSelectedCase(null)}
          >
            <div
              data-lenis-prevent
              className="relative max-h-[88svh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-[1.75rem] border border-bone/15 bg-bone text-ink shadow-[0_2.5rem_6rem_-1.5rem_rgba(0,0,0,0.75)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Dark Editorial Modal Header */}
              <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-bone/10 bg-ink px-6 py-5 text-bone sm:px-8">
                <div className="min-w-0">
                  <p className="eyebrow text-[0.62rem] text-flare">
                    {selectedCase.category}
                  </p>
                  <div className="mt-2 flex flex-wrap items-baseline gap-3">
                    <h3
                      id="case-modal-title"
                      className="display text-3xl text-bone sm:text-4xl"
                    >
                      {selectedCase.brand}
                    </h3>
                    <span className="rounded-full border border-bone/20 px-2.5 py-0.5 text-[0.65rem] tabular-nums text-bone/75">
                      {selectedCase.timeline}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCase(null)}
                  aria-label="Close case study"
                  className="inline-flex h-9 shrink-0 items-center justify-center rounded-full border border-bone/25 px-4 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-bone transition-colors hover:border-flare hover:bg-flare hover:text-ink"
                >
                  Close ✕
                </button>
              </div>

              <div className="space-y-6 p-6 sm:p-8">
                {/* Highlighted Outcome Banner */}
                <div className="rounded-2xl border border-flare/35 bg-flare/10 p-4 sm:p-5">
                  <p className="eyebrow text-[0.62rem] text-ink/75">Outcome</p>
                  <p className="mt-1.5 text-base font-semibold leading-snug text-ink sm:text-lg">
                    {selectedCase.result}
                  </p>
                </div>

                {/* Structured Details Grid */}
                <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-ink/10 bg-bone-2 p-4">
                    <dt className="eyebrow text-[0.62rem] text-muted">Goal</dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-ink/90">
                      {selectedCase.goal}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-ink/10 bg-bone-2 p-4">
                    <dt className="eyebrow text-[0.62rem] text-muted">My role</dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-ink/90">
                      {selectedCase.role}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-ink/10 bg-bone-2 p-4">
                    <dt className="eyebrow text-[0.62rem] text-muted">
                      Selection criteria
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-ink/90">
                      {selectedCase.criteria}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-ink/10 bg-bone-2 p-4">
                    <dt className="eyebrow text-[0.62rem] text-muted">
                      Deliverables
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-ink/90">
                      {selectedCase.deliverables}
                    </dd>
                  </div>
                </dl>

                {/* Media / Live Link */}
                {selectedCase.media && selectedCase.media.length > 0 && (
                  <div
                    className={`grid grid-cols-1 gap-4 ${
                      selectedCase.media.length > 1 ? "sm:grid-cols-2" : ""
                    }`}
                  >
                    {selectedCase.media.map((m) => {
                      const isLogo = m.src.endsWith("-mark.png");
                      const isYouTube = m.href?.includes("youtube.com");
                      const frame = (
                        <div
                          className={`group relative w-full overflow-hidden rounded-2xl border border-ink/15 ${
                            isLogo
                              ? "flex aspect-[16/7] items-center justify-center bg-ink p-8"
                              : "aspect-video bg-ink"
                          }`}
                        >
                          {isLogo ? (
                            <Image
                              src={m.src}
                              alt={m.alt}
                              width={140}
                              height={112}
                              loading="lazy"
                              className="h-16 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <Image
                              src={m.src}
                              alt={m.alt}
                              fill
                              loading="lazy"
                              sizes="(min-width: 640px) 600px, 92vw"
                              className="object-cover transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-105"
                            />
                          )}
                          {isYouTube && (
                            <span
                              aria-hidden="true"
                              className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-flare text-ink shadow-xl transition-transform duration-300 group-hover:scale-110"
                            >
                              <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6 fill-current">
                                <path d="M8 5v14l11-7z" />
                              </svg>
                            </span>
                          )}
                        </div>
                      );
                      return (
                        <figure key={m.src}>
                          {m.href ? (
                            <a href={m.href} target="_blank" rel="noopener noreferrer" className="block">
                              {frame}
                            </a>
                          ) : (
                            frame
                          )}
                          {m.caption && (
                            <figcaption className="mt-2.5 flex items-center justify-between gap-2 text-xs font-medium text-muted">
                              <span>{m.caption}</span>
                              {m.href && (
                                <a
                                  href={m.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="rounded-full bg-ink px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-bone hover:bg-flare hover:text-ink"
                                >
                                  Open link ↗
                                </a>
                              )}
                            </figcaption>
                          )}
                        </figure>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
