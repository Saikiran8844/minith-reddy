/**
 * Art-directed "content plates": pure CSS/SVG compositions standing in for social
 * content. They are deliberately abstract and labelled as concept visuals —
 * no real client work, handles or metrics are depicted.
 */

export type PlateVariant = "drop" | "unbox" | "review" | "reel" | "shelf" | "grid" | "voice" | "route";

const bg: Record<PlateVariant, string> = {
  drop: "#ff5a2b",
  unbox: "#c7a27a",
  review: "#4a2635",
  reel: "#2f3b31",
  shelf: "#d9cfbd",
  grid: "#1f2a36",
  voice: "#e0b25b",
  route: "#8e5a6c",
};

export default function Plate({
  variant,
  className = "",
  label = true,
}: {
  variant: PlateVariant;
  className?: string;
  label?: boolean;
}) {
  const dark = ["review", "reel", "grid", "route"].includes(variant);
  return (
    <div
      className={`relative h-full w-full overflow-hidden ${dark ? "text-bone" : "text-ink"} ${className}`}
      style={{ background: bg[variant] }}
    >
      {variant === "drop" && (
        <>
          <div className="absolute left-1/2 top-[38%] aspect-square w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink" />
          <div className="absolute left-1/2 top-[38%] aspect-square w-[34%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[0.6em] border-bone/90" />
          <p className="serif absolute bottom-[12%] left-[8%] right-[8%] text-[2.6em] leading-[0.9] italic">New drop</p>
        </>
      )}
      {variant === "unbox" && (
        <>
          <div className="absolute left-[18%] top-[30%] h-[34%] w-[64%] bg-ink/85" />
          <div className="absolute left-[18%] top-[22%] h-[10%] w-[64%] origin-bottom-left -skew-x-12 bg-ink/60" />
          <div className="absolute left-[46%] top-[22%] h-[42%] w-[8%] bg-flare" />
          <p className="eyebrow absolute bottom-[10%] left-[8%]">Unboxing — take 01</p>
        </>
      )}
      {variant === "review" && (
        <>
          <span className="serif absolute left-[8%] top-[4%] text-[7em] leading-none text-flare">&ldquo;</span>
          <p className="serif absolute left-[8%] right-[8%] top-[38%] text-[1.9em] leading-[1.02]">Day seven with it — honest thoughts.</p>
          <div className="absolute bottom-[10%] left-[8%] flex gap-1">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="h-[0.35em] w-[1.6em] bg-bone/70" />
            ))}
          </div>
        </>
      )}
      {variant === "reel" && (
        <>
          {[90, 66, 42].map((s, i) => (
            <div
              key={s}
              className="absolute left-1/2 top-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-bone/30"
              style={{ width: `${s}%`, opacity: 1 - i * 0.15 }}
            />
          ))}
          <svg viewBox="0 0 24 24" className="absolute left-1/2 top-1/2 w-[18%] -translate-x-1/2 -translate-y-1/2 fill-flare">
            <path d="M7 4l13 8-13 8z" />
          </svg>
          <p className="eyebrow absolute bottom-[8%] left-[8%]">Reel · 0:15</p>
        </>
      )}
      {variant === "shelf" && (
        <>
          <div className="absolute inset-x-[8%] top-[62%] h-[2px] bg-ink" />
          <div className="absolute bottom-[38%] left-[14%] h-[30%] w-[16%] rounded-t-full bg-flare" />
          <div className="absolute bottom-[38%] left-[36%] h-[42%] w-[20%] bg-ink" />
          <div className="absolute bottom-[38%] left-[62%] h-[22%] w-[22%] rounded-full bg-plum" />
          <p className="serif absolute bottom-[10%] left-[8%] text-[1.8em] italic">The collection</p>
        </>
      )}
      {variant === "grid" && (
        <div className="absolute inset-[8%] grid grid-cols-3 gap-[4%]">
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              className="aspect-square"
              style={{ background: ["#ff5a2b", "#c7a27a", "#eee7da", "#8e5a6c", "#e0b25b"][i % 5], opacity: i % 2 ? 0.9 : 0.6 }}
            />
          ))}
        </div>
      )}
      {variant === "voice" && (
        <>
          <div className="absolute inset-x-[8%] top-[34%] flex h-[26%] items-center gap-[3%]">
            {[30, 60, 90, 45, 75, 100, 55, 80, 40, 65, 35, 50].map((h, i) => (
              <span key={i} className="flex-1 rounded-full bg-ink" style={{ height: `${h}%` }} />
            ))}
          </div>
          <p className="serif absolute bottom-[10%] left-[8%] right-[8%] text-[1.8em] leading-none italic">In their own words</p>
        </>
      )}
      {variant === "route" && (
        <svg viewBox="0 0 100 140" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
          <path d="M10 120 C 30 90, 20 60, 50 55 S 85 25, 90 12" fill="none" stroke="#eee7da" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="10" cy="120" r="3" fill="#ff5a2b" />
          <circle cx="90" cy="12" r="3" fill="#eee7da" />
        </svg>
      )}
      {label && (
        <span className="absolute right-[6%] top-[5%] rounded-full border border-current/40 px-2 py-0.5 text-[0.55rem] uppercase tracking-[0.16em] opacity-80">
          Concept
        </span>
      )}
    </div>
  );
}
