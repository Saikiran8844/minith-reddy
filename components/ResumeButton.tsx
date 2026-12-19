"use client";

import { useEffect, useState } from "react";
import Magnetic from "./ui/Magnetic";
import { scrollToTarget } from "./SmoothScroll";

/**
 * Floating back-to-top button with the same magnetic, ping, and double-arrow slide animations.
 */
export default function ResumeButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.55);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-4 right-4 z-[60] transition-all duration-500 ease-[var(--ease-expo)] sm:bottom-6 sm:right-6 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <Magnetic strength={0.35}>
        <button
          type="button"
          onClick={() => scrollToTarget(0)}
          tabIndex={visible ? 0 : -1}
          aria-label="Back to top"
          data-cursor-label="Top"
          className="group relative flex h-13 w-13 items-center justify-center rounded-full bg-flare text-ink shadow-[0_1rem_2.5rem_-0.8rem_rgba(0,0,0,0.65)] transition-colors duration-500 hover:bg-bone"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-flare/60"
            style={{ animation: "resume-ping 2.6s ease-out infinite" }}
          />
          <span className="relative flex h-5 w-5 items-center justify-center overflow-hidden">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              aria-hidden="true"
            >
              <path d="M12 19V6M6 12l6-6 6 6" />
            </svg>
            <svg
              viewBox="0 0 24 24"
              className="absolute h-5 w-5 translate-y-8 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-y-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              aria-hidden="true"
            >
              <path d="M12 19V6M6 12l6-6 6 6" />
            </svg>
          </span>
        </button>
      </Magnetic>
    </div>
  );
}
