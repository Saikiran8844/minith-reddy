"use client";

import { useState } from "react";
import Image from "next/image";
import {
  about,
  advancedSkills,
  capabilities,
  introVideo,
  profile,
  testimonials,
  tools,
} from "@/lib/content";

export default function About() {
  const [videoPlaying, setVideoPlaying] = useState(false);

  const formattedLanguages = profile.languages.map((l) =>
    l.proficiency ? `${l.name} (${l.proficiency})` : l.name
  );

  const confirmedAdvanced = advancedSkills.filter((s) => s.confirmed);

  const isDirectVideo =
    introVideo.url.endsWith(".mp4") || introVideo.url.endsWith(".webm");

  return (
    <section
      id="about"
      className="relative z-10 overflow-hidden bg-ink text-bone"
      aria-label="About and capabilities"
    >
      <div className="px-gutter py-14 sm:py-16 lg:py-20">
        <div className="mb-8 flex items-center gap-4 text-bone/75">
          <span className="eyebrow">(05) — About &amp; Capabilities</span>
          <span data-reveal="rule" className="rule flex-1" />
        </div>

        {/* Top half: Human Profile (no repeated "Works across" or "Currently" list) */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait */}
          <div className="lg:col-span-4">
            <div
              data-reveal="clip"
              className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-bone/12 bg-ink-2"
            >
              <Image
                src={profile.portrait}
                alt={`Portrait of ${profile.name}`}
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-8 lg:pl-4">
            <h2
              data-reveal="lines"
              className="serif text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.08] text-bone"
            >
              Built in sales and customer conversations — focused now on{" "}
              <em className="italic text-flare">regional creator marketing</em>{" "}
              across South India.
            </h2>

            {/* Lean factual meta: Education, Languages, Location (no duplicate job history) */}
            <dl className="mt-10 grid grid-cols-1 gap-6 border-y border-bone/15 py-6 sm:grid-cols-3">
              <div>
                <dt className="eyebrow text-[0.65rem] text-bone/60">Education</dt>
                <dd className="mt-2 text-base font-medium leading-snug text-bone">
                  {about.education.degree}
                  <span className="mt-1 block text-xs text-bone/65">
                    {about.education.school} · {about.education.years}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-[0.65rem] text-bone/60">Languages</dt>
                <dd className="mt-2 text-base font-medium leading-snug text-bone">
                  {formattedLanguages.join(" · ")}
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-[0.65rem] text-bone/60">Base</dt>
                <dd className="mt-2 text-base font-medium leading-snug text-bone">
                  {profile.location}
                  <span className="mt-1 block text-xs text-bone/65">
                    Working across South India
                  </span>
                </dd>
              </div>
            </dl>

            {/* Compact 6-Card Capabilities Grid (merged directly — zero redundancy) */}
            <div id="capabilities" className="mt-10 scroll-mt-24">
              <p className="eyebrow mb-5 text-[0.65rem] text-flare">
                Core capabilities
              </p>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {capabilities.map((c, i) => (
                  <li
                    key={c.name}
                    data-reveal="rise"
                    data-delay={i * 0.04}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-bone/12 bg-ink-2 p-5 transition-colors duration-300 hover:border-bone/35"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[0.68rem] font-medium tabular-nums text-bone/55">
                        0{i + 1}
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 items-center justify-center rounded-full text-base transition-transform duration-300 group-hover:scale-110"
                        style={{ background: c.tone, color: "#0e0d0b" }}
                      >
                        {c.glyph}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-semibold leading-snug text-bone">
                      {c.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-bone/70">
                      {c.note}
                    </p>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                      style={{ background: c.tone }}
                    />
                  </li>
                ))}
              </ul>
            </div>

            {/* Optional Advanced Skills (only renders items confirmed by Minith) */}
            {confirmedAdvanced.length > 0 && (
              <div className="mt-8 rounded-2xl border border-bone/12 bg-ink-2 p-5">
                <p className="eyebrow text-[0.65rem] text-flare">Advanced skills</p>
                <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {confirmedAdvanced.map((s) => (
                    <li key={s.id} className="border-t border-bone/10 pt-3">
                      <p className="text-sm font-semibold text-bone">{s.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-bone/70">{s.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Toolkit Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <span className="eyebrow mr-2 text-[0.65rem] text-bone/60">Toolkit</span>
              {tools.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-bone/18 px-3.5 py-1 text-xs text-bone/85"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Optional 30-sec intro video (lazy-loaded with poster; hidden while empty) */}
            {introVideo.url && (
              <div className="mt-10">
                <p className="eyebrow mb-4 text-[0.65rem] text-bone/60">
                  {introVideo.title}
                </p>
                <div className="relative aspect-video overflow-hidden rounded-2xl border border-bone/12 bg-ink-2">
                  {videoPlaying ? (
                    isDirectVideo ? (
                      <video
                        src={introVideo.url}
                        poster={introVideo.poster || undefined}
                        controls
                        autoPlay
                        playsInline
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <iframe
                        src={introVideo.url}
                        title={introVideo.title}
                        allow="autoplay; fullscreen; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                    )
                  ) : (
                    <button
                      type="button"
                      onClick={() => setVideoPlaying(true)}
                      aria-label={`Play video: ${introVideo.title}`}
                      className="group relative flex h-full w-full items-center justify-center"
                    >
                      {introVideo.poster && (
                        <Image
                          src={introVideo.poster}
                          alt={introVideo.title}
                          fill
                          loading="lazy"
                          sizes="(min-width: 1024px) 55vw, 100vw"
                          className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
                        />
                      )}
                      <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-flare text-ink shadow-xl transition-transform duration-300 group-hover:scale-110">
                        <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Testimonials (completely omitted when empty) */}
        {testimonials.length > 0 && (
          <div className="mt-16 border-t border-bone/15 pt-12">
            <p className="eyebrow mb-7 text-[0.65rem] text-bone/60">
              What people say
            </p>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {testimonials.map((t) => (
                <figure
                  key={`${t.name}-${t.company}`}
                  className="flex flex-col justify-between rounded-2xl border border-bone/12 bg-ink-2 p-6"
                >
                  <blockquote className="serif text-2xl leading-snug text-bone">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 border-t border-bone/10 pt-4 text-sm">
                    <span className="block font-semibold text-bone">{t.name}</span>
                    <span className="text-bone/65">
                      {t.role}, {t.company}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
