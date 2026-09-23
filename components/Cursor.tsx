"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/motion";

/**
 * Custom cursor. Elements opt in with:
 *   data-cursor="link" | "view" | "drag" | "text" | "hide"
 *   data-cursor-label="Any label"   (shown inside the expanded cursor)
 * Plain <a> and <button> automatically get the "link" state.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    const html = document.documentElement;
    html.classList.add("has-cursor");

    const reduce = prefersReducedMotion();
    const d = dot.current!;
    const r = ring.current!;
    const dx = gsap.quickTo(d, "x", { duration: reduce ? 0 : 0.12, ease: "power3" });
    const dy = gsap.quickTo(d, "y", { duration: reduce ? 0 : 0.12, ease: "power3" });
    const rx = gsap.quickTo(r, "x", { duration: reduce ? 0 : 0.55, ease: "power3" });
    const ry = gsap.quickTo(r, "y", { duration: reduce ? 0 : 0.55, ease: "power3" });

    let visible = false;
    const move = (e: PointerEvent) => {
      if (!visible) {
        visible = true;
        gsap.to([d, r], { autoAlpha: 1, duration: 0.3 });
      }
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };

    let current = "";
    const setState = (state: string, text = "") => {
      if (state === current && label.current!.textContent === text) return;
      current = state;
      label.current!.textContent = text;
      const expanded = state === "view" || state === "drag" || !!text;
      gsap.to(r, {
        width: expanded ? 96 : state === "link" ? 56 : state === "text" ? 4 : 34,
        height: expanded ? 96 : state === "link" ? 56 : state === "text" ? 40 : 34,
        backgroundColor: expanded ? "rgba(255,90,43,1)" : "rgba(255,90,43,0)",
        borderColor: expanded ? "rgba(255,90,43,1)" : state === "link" ? "rgba(238,231,218,0.9)" : "rgba(238,231,218,0.45)",
        borderRadius: state === "text" ? 2 : 999,
        autoAlpha: state === "hide" ? 0 : 1,
        duration: 0.45,
        ease: "expo.out",
      });
      gsap.to(d, { scale: expanded || state === "hide" ? 0 : state === "link" ? 0.5 : 1, duration: 0.3 });
      gsap.to(label.current, { autoAlpha: expanded ? 1 : 0, scale: expanded ? 1 : 0.6, duration: 0.35 });
    };

    const over = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor], a, button");
      if (!el) return setState("default");
      const state = el.dataset.cursor ?? "link";
      setState(state, el.dataset.cursorLabel ?? (state === "view" ? "View" : state === "drag" ? "Scroll" : ""));
    };
    const leaveWindow = () => {
      visible = false;
      gsap.to([d, r], { autoAlpha: 0, duration: 0.3 });
    };
    const down = () => gsap.to(r, { scale: 0.85, duration: 0.2 });
    const up = () => gsap.to(r, { scale: 1, duration: 0.4, ease: "expo.out" });

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leaveWindow);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);

    return () => {
      html.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leaveWindow);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] hidden [@media(pointer:fine)]:block">
      <div
        ref={ring}
        className="invisible fixed left-0 top-0 flex h-[34px] w-[34px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-bone/45 mix-blend-normal"
      >
        <span ref={label} className="invisible eyebrow text-[0.62rem] text-ink" />
      </div>
      <div
        ref={dot}
        className="invisible fixed left-0 top-0 h-[6px] w-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-flare"
      />
    </div>
  );
}
