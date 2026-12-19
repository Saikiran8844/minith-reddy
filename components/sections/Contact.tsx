"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/motion";
import { profile } from "@/lib/content";
import Magnetic from "../ui/Magnetic";
import { scrollToTarget } from "../SmoothScroll";

const LINES = ["Let's", "create", "something", "that moves."];

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = () =>
      setTime(
        new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" }).format(new Date())
      );
    fmt();
    const id = setInterval(fmt, 30_000);
    return () => clearInterval(id);
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);

      // Section transition: the flare panel opens out of an inset frame as it arrives
      gsap.fromTo(
        q("[data-contact-panel]"),
        { clipPath: "inset(12% 6% 0% 6% round 2rem)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0rem)",
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "top top", scrub: true },
        }
      );

      // Headline lines rise in, then drift apart horizontally with scroll
      gsap.from(q("[data-contact-line] > span"), {
        yPercent: 110,
        duration: 1.4,
        stagger: 0.08,
        ease: "expo.out",
        scrollTrigger: { trigger: q("[data-contact-lines]")[0], start: "top 75%", once: true },
      });
      q("[data-contact-line]").forEach((line, i) => {
        gsap.fromTo(
          line,
          { xPercent: i % 2 ? 6 : -6 },
          {
            xPercent: i % 2 ? -3 : 3,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true },
          }
        );
      });
    },
    { scope: root }
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const socials = [
    profile.linkedin && { label: "LinkedIn", href: profile.linkedin },
    profile.instagram && { label: "Instagram", href: profile.instagram },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <section id="contact" ref={root} className="relative z-10 bg-ink" aria-label="Contact">
      <div data-contact-panel className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-flare px-gutter pb-6 pt-28 text-ink">
        <div className="flex items-center gap-4">
          <span className="eyebrow">(09) — Contact</span>
          <span className="h-px flex-1 bg-ink/20" />
          <span className="eyebrow hidden sm:inline">Open to Influencer Marketing Specialist, social &amp; brand partnership roles</span>
        </div>

        <h2 data-contact-lines className="my-12" aria-label="Let's create something that moves.">
          {LINES.map((l, i) => (
            <span
              key={l}
              data-contact-line
              aria-hidden="true"
              className={`line-mask display text-[17vw] lg:text-[12.5vw] ${i === 1 ? "pl-[12vw]" : ""} ${i === 3 ? "text-right" : ""}`}
            >
              <span className={i === 3 ? "serif font-normal normal-case italic" : ""}>{l}</span>
            </span>
          ))}
        </h2>

        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-4 text-ink/60">Write to me</p>
            <div className="flex flex-wrap items-center gap-4">
              <Magnetic strength={0.2}>
                <a
                  href={`mailto:${profile.email}`}
                  className="group relative block text-[7.4vw] leading-none sm:text-[5vw] lg:text-[3.4vw]"
                  data-cursor-label="Email"
                >
                  {profile.email}
                  <span className="absolute -bottom-1 left-0 h-[2px] w-full origin-right scale-x-0 bg-ink transition-transform duration-700 ease-[var(--ease-expo)] group-hover:origin-left group-hover:scale-x-100" />
                </a>
              </Magnetic>
              <button
                type="button"
                onClick={copy}
                className="rounded-full border border-ink/40 px-4 py-2 text-xs uppercase tracking-[0.14em] transition-colors hover:bg-ink hover:text-flare"
                aria-live="polite"
              >
                {copied ? "Copied ✓" : "Copy"}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 text-sm lg:col-span-5">
            <div>
              <p className="eyebrow text-ink/60">Call</p>
              <Magnetic strength={0.25}>
                <a href={profile.phoneHref} className="mt-2 block text-lg">
                  {profile.phone}
                </a>
              </Magnetic>
            </div>
            <div>
              <p className="eyebrow text-ink/60">Social</p>
              {socials.length ? (
                <ul className="mt-2 space-y-1">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-lg underline-offset-4 hover:underline">
                        {s.label} ↗
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-lg text-ink/60">Available on request</p>
              )}
            </div>
          </div>
        </div>

        <footer className="mt-16 flex flex-col gap-4 border-t border-ink/20 pt-5 text-xs uppercase tracking-[0.14em] sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Minith Reddy</span>
          <span className="tabular-nums">India · {time || "—"} IST</span>
          <button type="button" onClick={() => scrollToTarget(0)} className="text-left uppercase tracking-[0.14em] sm:text-right">
            Back to top ↑
          </button>
        </footer>
      </div>
    </section>
  );
}
