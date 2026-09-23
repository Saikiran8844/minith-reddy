"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, onIntroDone, prefersReducedMotion } from "@/lib/motion";
import Magnetic from "./ui/Magnetic";

/**
 * Floating resume download: a round button with a chat-style bubble
 * ("Click me for my resume") that types in after the intro. The bubble
 * tucks away once the visitor scrolls on, and returns on hover.
 */
export default function ResumeButton() {
  const root = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const [typing, setTyping] = useState(true);
  const shown = useRef(false);

  const showBubble = (on: boolean) => {
    if (!bubble.current || shown.current === on) return;
    shown.current = on;
    gsap.to(bubble.current, {
      autoAlpha: on ? 1 : 0,
      x: on ? 0 : 16,
      scale: on ? 1 : 0.9,
      duration: prefersReducedMotion() ? 0 : 0.5,
      ease: "expo.out",
    });
  };

  useGSAP(
    () => {
      const reduce = prefersReducedMotion();
      gsap.set(root.current, { autoAlpha: 0, y: 30 });
      gsap.set(bubble.current, { autoAlpha: 0, x: 16, scale: 0.9, transformOrigin: "100% 50%" });
      return onIntroDone(() => {
        gsap.to(root.current, { autoAlpha: 1, y: 0, duration: reduce ? 0 : 1, delay: 1, ease: "expo.out" });
        // Chat bubble: typing dots first, then the message
        gsap.delayedCall(reduce ? 0 : 1.8, () => {
          showBubble(true);
          gsap.delayedCall(reduce ? 0 : 1.1, () => setTyping(false));
        });
      });
    },
    { scope: root }
  );

  // Tuck the bubble away once the visitor is well into the page
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > window.innerHeight * 1.2 && shown.current) showBubble(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      ref={root}
      className="invisible fixed bottom-4 right-4 z-[60] flex items-center gap-3 sm:bottom-6 sm:right-6"
      onPointerEnter={() => {
        setTyping(false);
        showBubble(true);
      }}
    >
      {/* Chat bubble */}
      <div
        ref={bubble}
        role="status"
        className="invisible relative rounded-2xl rounded-br-md bg-bone px-4 py-3 text-sm text-ink shadow-[0_1rem_2.5rem_-0.8rem_rgba(0,0,0,0.6)]"
      >
        {typing ? (
          <span className="flex h-5 items-center gap-1" aria-label="typing">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="h-1.5 w-1.5 rounded-full bg-ink/60"
                style={{ animation: `typing-dot 1s ${i * 0.15}s infinite ease-in-out` }}
              />
            ))}
          </span>
        ) : (
          <a href="/Minith_Reddy_Resume.pdf" download="Minith_Reddy_Resume.pdf" className="whitespace-nowrap">
            Click me for my <span className="serif text-base italic text-flare">resume</span>
          </a>
        )}
      </div>

      {/* Round download button */}
      <Magnetic strength={0.35}>
        <a
          href="/Minith_Reddy_Resume.pdf"
          download="Minith_Reddy_Resume.pdf"
          aria-label="Download Minith Reddy's resume (PDF)"
          data-cursor-label="PDF"
          className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-flare text-ink shadow-[0_1rem_2.5rem_-0.8rem_rgba(0,0,0,0.6)] transition-colors duration-500 hover:bg-bone"
        >
          <span className="absolute inset-0 rounded-full border border-flare/60" style={{ animation: "resume-ping 2.4s ease-out infinite" }} />
          <span className="relative flex h-6 w-6 items-center justify-center overflow-hidden">
          <svg viewBox="0 0 24 24" className="h-5 w-5 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-y-8" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 4v13M6 11l6 6 6-6M5 20h14" />
          </svg>
          <svg viewBox="0 0 24 24" className="absolute h-5 w-5 -translate-y-8 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-y-0" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 4v13M6 11l6 6 6-6M5 20h14" />
          </svg>
          </span>
        </a>
      </Magnetic>
    </div>
  );
}
