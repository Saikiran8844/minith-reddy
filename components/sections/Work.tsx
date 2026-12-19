"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/motion";
import {
  caseStudies,
  profile,
  proof,
  sampleShortlist,
  workGallery,
  type CaseStudy,
} from "@/lib/content";
import ProofDashboard from "../ui/ProofDashboard";

export default function Work() {
  const root = useRef<HTMLElement>(null);
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const tags = profile.tagline.split(" • ");

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);

      (q("[data-count-to]") as HTMLElement[]).forEach((el) => {
        const to = Number(el.dataset.countTo);
        const obj = { v: 0 };
        el.textContent = "0";
        gsap.to(obj, {
          v: to,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          onUpdate: () => (el.textContent = Math.round(obj.v).toLocaleString("en-IN")),
        });
      });
    },
    { scope: root }
  );

  useEffect(() => {
    if (!selectedCase) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCase(null);
    };
    window.__lenis?.stop();
    window.addEventListener("keydown", onKey);
    return () => {
      window.__lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedCase]);

  return (
    <section
      id="work"
      ref={root}
      className="relative z-10 bg-bone text-ink"
      aria-label="Proof and work"
    >
      {/* Single marquee ticker on the entire page — bridge between Hero and Proof */}
      <div className="overflow-hidden border-b border-ink/15 py-5" aria-hidden="true">
        <div className="marquee-track flex w-max whitespace-nowrap">
          {[0, 1].map((k) => (
            <div key={k} className="flex">
              {[...tags, ...tags].map((t, i) => (
                <span key={`${k}-${i}`} className="display flex items-center px-6 text-[8vw] sm:text-[5vw] lg:text-[4vw]">
                  {t}
                  <span className="ml-12 inline-block h-[0.2em] w-[0.2em] rounded-full bg-flare" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="px-gutter pb-14 pt-12 sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-16">
        <div className="mb-8 flex items-center gap-4 text-ink/75">
          <span className="eyebrow">(02) — Proof &amp; Work</span>
          <span data-reveal="rule" className="rule flex-1" />
          <span className="eyebrow hidden sm:inline">South India · Instagram · Facebook</span>
        </div>

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 data-reveal="lines" className="display max-w-[14ch] text-[13vw] sm:text-[9vw] lg:text-[6.8vw]">
            {proof.headline}
          </h2>
          <p data-reveal="lines" className="max-w-sm text-base leading-relaxed text-ink/70 lg:text-right">
            Verified numbers and real brand work...!
          </p>
        </div>

        {/* Interactive Proof Dashboard (dark bento, 100% verified data only) */}
        <ProofDashboard />

        {/* Case Studies (hidden until Minith supplies real campaign data) */}
        {caseStudies.length > 0 && (
          <div className="mt-20 lg:mt-28">
            <div className="mb-8 flex items-center gap-4">
              <p className="eyebrow text-ink/75">Selected Case Studies</p>
              <span className="h-px flex-1 bg-ink/15" />
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {caseStudies.map((cs) => (
                <article
                  key={cs.id}
                  id={cs.id}
                  className="flex flex-col justify-between rounded-2xl border border-ink/15 bg-bone-2 p-6 transition-colors hover:border-ink/40 lg:p-8"
                >
                  <div>
                    <p className="eyebrow text-muted">{cs.category}</p>
                    <h3 className="display mt-3 text-3xl lg:text-4xl">{cs.brand}</h3>
                    <p className="mt-4 text-sm leading-relaxed text-ink/80">
                      <span className="font-semibold text-ink">Goal: </span>
                      {cs.goal}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink/80">
                      <span className="font-semibold text-ink">Result: </span>
                      {cs.result}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-ink/15 pt-4">
                    <span className="text-xs tabular-nums text-muted">{cs.timeline}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedCase(cs)}
                      className="text-sm font-semibold underline decoration-flare underline-offset-4 hover:text-ink/75"
                    >
                      Read case study →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Real Work Gallery (lightweight thumbnails linking out; hidden until filled) */}
        {workGallery.length > 0 && (
          <div className="mt-20 lg:mt-28">
            <div className="mb-8 flex items-center gap-4">
              <p className="eyebrow text-ink/75">Campaign Work Gallery</p>
              <span className="h-px flex-1 bg-ink/15" />
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {workGallery.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block overflow-hidden rounded-xl border border-ink/10 bg-ink"
                >
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      src={item.thumbnail}
                      alt={item.alt}
                      fill
                      loading="lazy"
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/50 to-transparent p-3 text-bone">
                    <p className="eyebrow text-[0.62rem] text-flare">{item.platform} ↗</p>
                    {item.caption && <p className="mt-1 line-clamp-2 text-xs leading-snug">{item.caption}</p>}
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Sample Creator Shortlist (optional self-initiated showcase; hidden until filled) */}
        {sampleShortlist.creators.length > 0 && (
          <div className="mt-20 lg:mt-28">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="eyebrow text-muted">{sampleShortlist.label}</p>
                {sampleShortlist.brand && (
                  <h3 className="serif mt-2 text-3xl italic text-ink">
                    Shortlist for {sampleShortlist.brand}
                  </h3>
                )}
              </div>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-ink/15">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead className="border-b border-ink/15 bg-bone-2">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Handle</th>
                    <th className="px-4 py-3 font-semibold">Platform</th>
                    <th className="px-4 py-3 font-semibold">Niche</th>
                    <th className="px-4 py-3 font-semibold">Followers</th>
                    <th className="px-4 py-3 font-semibold">Engagement rate</th>
                    <th className="px-4 py-3 font-semibold">Why they fit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/10">
                  {sampleShortlist.creators.map((c) => (
                    <tr key={c.handle} className="hover:bg-bone-2/60">
                      <td className="px-4 py-3 font-medium">{c.handle}</td>
                      <td className="px-4 py-3">{c.platform}</td>
                      <td className="px-4 py-3">{c.niche}</td>
                      <td className="px-4 py-3 tabular-nums">{c.followers}</td>
                      <td className="px-4 py-3 tabular-nums">{c.engagementRate}</td>
                      <td className="px-4 py-3 text-ink/80">{c.whyTheyFit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Accessible Case Study Modal */}
      {selectedCase && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          className="fixed inset-0 z-[95] flex items-center justify-center bg-ink/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedCase(null)}
        >
          <div
            className="max-h-[90svh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-bone p-6 text-ink shadow-2xl sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-ink/15 pb-5">
              <div>
                <p className="eyebrow text-muted">{selectedCase.category}</p>
                <h3 id="case-modal-title" className="display mt-2 text-4xl sm:text-5xl">
                  {selectedCase.brand}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                aria-label="Close case study"
                className="rounded-full border border-ink/25 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] hover:bg-ink hover:text-bone"
              >
                Close
              </button>
            </div>

            <dl className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <dt className="eyebrow text-muted">Goal</dt>
                <dd className="mt-1.5 text-sm leading-relaxed">{selectedCase.goal}</dd>
              </div>
              <div>
                <dt className="eyebrow text-muted">My role</dt>
                <dd className="mt-1.5 text-sm leading-relaxed">{selectedCase.role}</dd>
              </div>
              <div>
                <dt className="eyebrow text-muted">Creator selection criteria</dt>
                <dd className="mt-1.5 text-sm leading-relaxed">{selectedCase.criteria}</dd>
              </div>
              <div>
                <dt className="eyebrow text-muted">Deliverables</dt>
                <dd className="mt-1.5 text-sm leading-relaxed">{selectedCase.deliverables}</dd>
              </div>
              <div>
                <dt className="eyebrow text-muted">Timeline</dt>
                <dd className="mt-1.5 text-sm leading-relaxed">{selectedCase.timeline}</dd>
              </div>
              <div>
                <dt className="eyebrow text-muted">Result</dt>
                <dd className="mt-1.5 text-sm font-semibold leading-relaxed text-ink">{selectedCase.result}</dd>
              </div>
            </dl>

            {selectedCase.media && selectedCase.media.length > 0 && (
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {selectedCase.media.map((m) => {
                  const content = (
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-ink">
                      <Image
                        src={m.src}
                        alt={m.alt}
                        fill
                        loading="lazy"
                        sizes="(min-width: 640px) 45vw, 90vw"
                        className="object-cover"
                      />
                    </div>
                  );
                  return (
                    <figure key={m.src}>
                      {m.href ? (
                        <a href={m.href} target="_blank" rel="noopener noreferrer">
                          {content}
                        </a>
                      ) : (
                        content
                      )}
                      {m.caption && <figcaption className="mt-2 text-xs text-muted">{m.caption}</figcaption>}
                    </figure>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
