import Image from "next/image";
import { about, profile } from "@/lib/content";

export default function About() {
  return (
    <section id="about" className="relative z-10 bg-bone text-ink" aria-label="About">
      <div className="px-gutter pb-24 pt-24 sm:pt-36 lg:pb-36">
        <div className="mb-12 flex items-center gap-4">
          <span className="eyebrow">(07) — About</span>
          <span data-reveal="rule" className="rule flex-1" />
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Portrait slot — a real photo if provided, otherwise a typographic monogram */}
          <div className="lg:col-span-4">
            <div data-reveal="clip" className="relative aspect-[3/4] overflow-hidden bg-ink" data-cursor="view" data-cursor-label="Hello">
              <div className="absolute inset-0">
                {profile.portrait ? (
                  <Image
                    src={profile.portrait}
                    alt={`Portrait of ${profile.name}`}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="relative flex h-full w-full flex-col justify-between p-6 text-bone">
                    <span className="eyebrow text-bone/50">Minith Reddy</span>
                    <p className="display text-center text-[40vw] leading-[0.75] text-flare lg:text-[15vw]" aria-hidden="true">
                      M<span className="serif font-normal normal-case italic text-bone">r</span>
                    </p>
                    <div className="flex justify-between text-xs text-bone/60">
                      <span>{profile.languages.join(" · ")}</span>
                      <span>In sales &amp; marketing since 2022</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <p data-reveal="scrub-words" className="serif text-[9vw] leading-[1.02] sm:text-[6vw] lg:text-[3.6vw]">
              {about.lead}
            </p>

            <div className="mt-16 grid grid-cols-1 gap-12 sm:grid-cols-2">
              <div>
                <p className="eyebrow text-ink/55">Works across</p>
                <ul className="mt-5">
                  {about.range.map((r, i) => (
                    <li key={r} data-reveal="rise" data-delay={i * 0.05} className="flex items-baseline gap-4 border-t border-ink/15 py-3 text-xl">
                      <span className="text-xs tabular-nums text-flare">0{i + 1}</span>
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
              <dl className="space-y-8">
                <div data-reveal="rise">
                  <dt className="eyebrow text-ink/55">Currently</dt>
                  <dd className="mt-2 text-xl leading-snug">
                    {profile.role} at Upchar
                    <span className="block text-ink/60">Freelance social, content &amp; marketing — CarrotKart / LX7</span>
                  </dd>
                </div>
                <div data-reveal="rise" data-delay="0.05">
                  <dt className="eyebrow text-ink/55">Education</dt>
                  <dd className="mt-2 text-xl leading-snug">
                    {about.education.degree}
                    <span className="block text-ink/60">
                      {about.education.school} · {about.education.years}
                    </span>
                  </dd>
                </div>
                <div data-reveal="rise" data-delay="0.1">
                  <dt className="eyebrow text-ink/55">Languages</dt>
                  <dd className="mt-2 text-xl">{profile.languages.join(" · ")}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
