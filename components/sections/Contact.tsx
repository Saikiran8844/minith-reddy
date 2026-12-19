"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/motion";
import { profile, type ResourceItem } from "@/lib/content";
import Magnetic from "../ui/Magnetic";
import { scrollToTarget } from "../SmoothScroll";

export default function Contact({
  availableResources = [],
}: {
  availableResources?: ResourceItem[];
}) {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = () =>
      setTime(
        new Intl.DateTimeFormat("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
          timeZone: "Asia/Kolkata",
        }).format(new Date())
      );
    fmt();
    const id = setInterval(fmt, 30_000);
    return () => clearInterval(id);
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);

      gsap.fromTo(
        q("[data-contact-card]"),
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "expo.out",
          clearProps: "transform,opacity",
          immediateRender: false,
          scrollTrigger: {
            trigger: root.current,
            start: "top 88%",
            once: true,
          },
        }
      );
    },
    { scope: root }
  );

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 2400);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      showToast("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const socials = [
    profile.linkedin && {
      label: "LinkedIn",
      handle: "minith-reddy-tokala",
      href: profile.linkedin,
    },
    profile.instagram && {
      label: "Instagram",
      handle: `@${profile.instagram.replace(/\/+$/, "").split("/").pop()}`,
      href: profile.instagram,
    },
  ].filter(Boolean) as { label: string; handle: string; href: string }[];

  return (
    <section
      id="contact"
      ref={root}
      className="relative z-10 overflow-hidden bg-bone text-ink"
      aria-label="Contact"
    >
      <div className="px-gutter pb-8 pt-14 sm:pt-16 lg:pb-10 lg:pt-20">
        {/* Top eyebrow bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-1 items-center gap-4 text-ink/75">
            <span className="eyebrow">(06) — Contact</span>
            <span data-reveal="rule" className="rule hidden flex-1 sm:block" />
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-bone-2 px-3.5 py-1.5 text-[0.7rem] font-medium uppercase tracking-[0.12em] text-ink">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-flare opacity-75 [animation:resume-ping_2.2s_ease-out_infinite]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-flare" />
            </span>
            Open to roles &amp; brand partnerships
          </span>
        </div>

        {/* Crisp Display Headline */}
        <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <h2
            data-reveal="lines"
            className="display text-[13vw] leading-[0.88] sm:text-[8.5vw] lg:text-[6.2vw]"
          >
            Let&apos;s work{" "}
            <em className="serif font-normal normal-case italic text-flare">
              together.
            </em>
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-muted sm:text-base lg:text-right">
            Hiring for influencer marketing, social media or brand partnerships? Reach out directly by email, phone or LinkedIn.
          </p>
        </div>

        {/* Balanced 2-Column Direct Contact Hub (zero form / no SMTP required) */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: High-Contrast Direct Email Card (Flare #ff5a2b) */}
          <div
            data-contact-card
            className="relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] bg-flare p-6 text-ink shadow-[0_2rem_4rem_-2rem_rgba(14,13,11,0.35)] sm:p-8 lg:col-span-7 lg:p-10"
          >
            <div>
              <p className="eyebrow text-[0.68rem] text-ink/75">Direct email</p>
              <div className="mt-4">
                <Magnetic strength={0.18}>
                  <a
                    href={`mailto:${profile.email}`}
                    className="group relative inline-block break-all text-[clamp(1.4rem,3.3vw,2.8rem)] font-bold leading-tight tracking-tight text-ink"
                    data-cursor-label="Email"
                  >
                    {profile.email}
                    <span className="absolute -bottom-1 left-0 h-[2px] w-full origin-right scale-x-0 bg-ink transition-transform duration-500 ease-[var(--ease-expo)] group-hover:origin-left group-hover:scale-x-100" />
                  </a>
                </Magnetic>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-ink/20 pt-6">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-bone transition-colors hover:bg-bone hover:text-ink"
              >
                {copied ? "Copied ✓" : "Copy email"}
              </button>
              <a
                href={profile.resumePath}
                download="Minith_Reddy_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-ink/55 px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-ink hover:text-bone"
              >
                Download resume ↓
              </a>
            </div>
          </div>

          {/* Right: Direct Channels Card (Dark #0e0d0b) */}
          <div
            data-contact-card
            className="flex flex-col justify-between rounded-[1.75rem] border border-ink/15 bg-ink p-6 text-bone shadow-[0_2rem_4rem_-2rem_rgba(14,13,11,0.45)] sm:p-8 lg:col-span-5"
          >
            <div className="space-y-3">
              <a
                href={profile.phoneHref}
                className="group flex items-center justify-between rounded-2xl border border-bone/12 bg-ink-2 p-4 transition-colors hover:border-flare/60"
              >
                <div>
                  <p className="eyebrow text-[0.62rem] text-bone/60">
                    Call / WhatsApp
                  </p>
                  <p className="mt-1 text-lg font-semibold tabular-nums text-bone">
                    {profile.phone}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="text-bone/60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-flare"
                >
                  ↗
                </span>
              </a>

              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-bone/12 bg-ink-2 p-4 transition-colors hover:border-flare/60"
                >
                  <div className="min-w-0">
                    <p className="eyebrow text-[0.62rem] text-bone/60">
                      {s.label}
                    </p>
                    <p className="mt-1 truncate text-lg font-semibold text-bone">
                      {s.handle}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="ml-3 shrink-0 text-bone/60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-flare"
                  >
                    ↗
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-bone/12 pt-4 text-xs text-bone/65">
              <span>{profile.location} · South India</span>
              <span className="tabular-nums text-bone/85">
                {time ? `${time} IST` : "IST"}
              </span>
            </div>
          </div>
        </div>

        {/* Downloadable Resources row — only renders PDFs that exist in /public/resources/ */}
        {availableResources.length > 0 && (
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-ink/15 pt-6">
            <span className="eyebrow mr-2 text-muted">Resources</span>
            {availableResources.map((r) => (
              <a
                key={r.href}
                href={r.href}
                download
                className="inline-flex items-center gap-2 rounded-full border border-ink/25 bg-bone-2 px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-bone"
              >
                <span>{r.label}</span>
                <span className="opacity-70">{r.description} ↓</span>
              </a>
            ))}
          </div>
        )}

        {/* Clean Footer */}
        <footer className="mt-10 flex flex-col gap-3 border-t border-ink/15 pt-5 text-xs font-medium uppercase tracking-[0.14em] text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span className="tabular-nums">India · {time || "—"} IST</span>
          <button
            type="button"
            onClick={() => scrollToTarget(0)}
            className="text-left uppercase tracking-[0.14em] text-ink underline-offset-4 hover:underline sm:text-right"
          >
            Back to top ↑
          </button>
        </footer>
      </div>

      {/* Accessible Toast Confirmation */}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed bottom-6 left-1/2 z-[100] -translate-x-1/2"
      >
        {toastMsg && (
          <div className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bone shadow-xl [animation:toast-in_.28s_ease-out]">
            {toastMsg}
          </div>
        )}
      </div>
    </section>
  );
}
