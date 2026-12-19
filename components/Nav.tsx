"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/motion";
import { scrollToTarget } from "./SmoothScroll";
import Magnetic from "./ui/Magnetic";
import { profile } from "@/lib/content";

const LINKS = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const bar = useRef<HTMLElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const hidden = useRef(false);
  const menuTl = useRef<gsap.core.Timeline | null>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Scroll progress + hide-on-scroll-down / show-on-scroll-up + active-section highlight
  useGSAP(() => {
    const el = bar.current!;

    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        gsap.set(progress.current, { scaleX: self.progress });
        const hide = self.direction === 1 && self.scroll() > window.innerHeight * 0.6;
        if (hide === hidden.current) return;
        hidden.current = hide;
        if (prefersReducedMotion()) {
          gsap.set(el, { yPercent: hide ? -120 : 0 });
        } else {
          gsap.to(el, { yPercent: hide ? -120 : 0, duration: 0.55, ease: "expo.out", overwrite: true });
        }
      },
    });

    const sectionTriggers = LINKS.map(({ href }) =>
      ScrollTrigger.create({
        trigger: href,
        start: "top 45%",
        end: "bottom 45%",
        onToggle: (s) => s.isActive && setActive(href),
      })
    );

    return () => {
      st.kill();
      sectionTriggers.forEach((t) => t.kill());
    };
  });

  // Fullscreen menu timeline (mobile + tablet)
  useGSAP(
    () => {
      const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
      tl.set(overlay.current, { visibility: "visible" })
        .fromTo(
          overlay.current,
          { clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" },
          { clipPath: "circle(150% at calc(100% - 2.5rem) 2.5rem)", duration: 0.9, ease: "expo.inOut" }
        )
        .from("[data-menu-link]", { yPercent: 110, duration: 0.9, stagger: 0.05 }, "-=0.4")
        .from("[data-menu-meta]", { opacity: 0, y: 20, duration: 0.7, stagger: 0.05 }, "-=0.7");
      menuTl.current = tl;
    },
    { scope: overlay }
  );

  useEffect(() => {
    const tl = menuTl.current;
    if (!tl) return;
    if (prefersReducedMotion()) {
      tl.progress(open ? 1 : 0).pause();
    } else if (open) {
      tl.timeScale(1).play();
    } else {
      tl.timeScale(1.6).reverse();
    }
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => scrollToTarget(href), open ? 320 : 0);
  };

  return (
    <>
      <header
        ref={bar}
        className={`fixed inset-x-0 top-0 z-[70] px-gutter pt-5 ${open ? "text-ink" : "text-bone mix-blend-difference"}`}
      >
        <nav aria-label="Primary" className="flex items-center justify-between">
          <a href="#top" onClick={go("#top")} className="group flex items-baseline gap-2" aria-label="Minith Reddy — back to top">
            <span className="display display-wide text-xl tracking-tight">Minith</span>
            <span className="serif text-lg italic opacity-80 transition-opacity group-hover:opacity-100">Reddy</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {LINKS.map((l, i) => {
              const isActive = active === l.href;
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={go(l.href)}
                    aria-current={isActive ? "location" : undefined}
                    className="group relative flex items-baseline gap-1.5 overflow-hidden px-3 py-2 text-sm"
                  >
                    <span className="text-[0.65rem] tabular-nums opacity-65">0{i + 1}</span>
                    <span className="relative block overflow-hidden">
                      <span className="block transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-full">
                        {l.label}
                      </span>
                      <span className="serif absolute left-0 top-0 block translate-y-full text-[1.05em] italic transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-y-0">
                        {l.label}
                      </span>
                    </span>
                    <span
                      className={`absolute bottom-1 left-3 right-3 h-px origin-left bg-current transition-transform duration-700 ease-[var(--ease-expo)] ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:block">
            <Magnetic>
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-2 rounded-full border border-current px-5 py-2.5 text-sm"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                Let&apos;s talk
              </a>
            </Magnetic>
          </div>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu"
            className="relative z-[80] flex h-11 items-center gap-3 lg:hidden"
          >
            <span className="eyebrow">{open ? "Close" : "Menu"}</span>
            <span className="relative block h-3 w-6" aria-hidden="true">
              <span className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-500 ${open ? "translate-y-1.5 rotate-45" : ""}`} />
              <span className={`absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-500 ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
            </span>
          </button>
        </nav>
        <div className="mt-4 h-px w-full bg-current/20" aria-hidden="true">
          <div ref={progress} className="h-px w-full origin-left scale-x-0 bg-current" />
        </div>
      </header>

      <div
        id="menu"
        ref={overlay}
        className="invisible fixed inset-0 z-[65] flex flex-col justify-between bg-flare px-gutter pb-8 pt-28 text-ink lg:hidden"
        aria-hidden={!open}
      >
        <ul className="space-y-1">
          {LINKS.map((l, i) => (
            <li key={l.href} className="overflow-hidden">
              <a
                data-menu-link
                href={l.href}
                onClick={go(l.href)}
                tabIndex={open ? 0 : -1}
                className="display flex items-baseline gap-3 text-[16vw] sm:text-[12vw]"
              >
                <span className="text-sm font-medium tabular-nums">0{i + 1}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="space-y-2 text-sm">
          <a data-menu-meta tabIndex={open ? 0 : -1} href={`mailto:${profile.email}`} className="block underline underline-offset-4">
            {profile.email}
          </a>
          <a data-menu-meta tabIndex={open ? 0 : -1} href={profile.phoneHref} className="block">
            {profile.phone}
          </a>
          <p data-menu-meta className="eyebrow pt-4 opacity-80">
            {profile.role}
          </p>
        </div>
      </div>
    </>
  );
}
