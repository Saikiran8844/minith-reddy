"use client";

import { gsap, ScrollTrigger, SplitText, useGSAP, prefersReducedMotion, isLowPower } from "@/lib/motion";

/**
 * Declarative scroll motion. Sections mark elements with data attributes and this
 * single engine builds the timelines — one place to tune timing across the site.
 *
 *  data-reveal="lines"        split into masked lines that rise into place
 *  data-reveal="scrub-words"  words brighten progressively with scroll position
 *  data-reveal="clip"         clip-path mask wipe; first child de-zooms (image reveal)
 *  data-reveal="rise"         small rise for supporting UI (used sparingly)
 *  data-reveal="rule"         hairline draws across
 *  data-parallax="0.15"       drifts at a different speed to the page (+/-)
 *  data-delay="0.2"           optional delay for lines / rise / clip
 */
export default function RevealEngine() {
  useGSAP((_ctx, contextSafe) => {
    if (prefersReducedMotion()) return;
    const low = isLowPower();
    const splits: SplitText[] = [];

    const build = contextSafe!(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
        const split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "split-line" });
        splits.push(split);
        gsap.from(split.lines, {
          yPercent: 110,
          duration: 1.25,
          stagger: 0.08,
          delay: Number(el.dataset.delay ?? 0),
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="scrub-words"]').forEach((el) => {
        const split = SplitText.create(el, { type: "words" });
        splits.push(split);
        gsap.fromTo(
          split.words,
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="clip"]').forEach((el) => {
        const inner = el.firstElementChild;
        const dir = el.dataset.clipFrom ?? "bottom";
        const from =
          dir === "left" ? "inset(0% 100% 0% 0%)" : dir === "right" ? "inset(0% 0% 0% 100%)" : "inset(100% 0% 0% 0%)";
        const tl = gsap.timeline({
          delay: Number(el.dataset.delay ?? 0),
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
        tl.fromTo(el, { clipPath: from }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut" });
        if (inner) tl.fromTo(inner, { scale: 1.3 }, { scale: 1, duration: 1.8, ease: "expo.out" }, 0.1);
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="rise"]').forEach((el) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 1.1,
          delay: Number(el.dataset.delay ?? 0),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="rule"]').forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: el, start: "top 92%", once: true } }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = Number(el.dataset.parallax) * (low ? 0.5 : 1);
        gsap.fromTo(
          el,
          { yPercent: -speed * 100 },
          {
            yPercent: speed * 100,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });

      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });

    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) build();
    });

    return () => {
      cancelled = true;
      splits.forEach((s) => s.revert());
    };
  });

  return null;
}
