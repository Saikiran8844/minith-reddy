import Plate, { type PlateVariant } from "./Plate";

/** A story-format frame (9:16) wrapping a concept plate. Handles are generic placeholders. */
export default function StoryFrame({
  variant,
  handle = "creator",
  progress = 2,
  className = "",
}: {
  variant: PlateVariant;
  handle?: string;
  progress?: number;
  className?: string;
}) {
  return (
    <div className={`relative aspect-[9/16] overflow-hidden rounded-[1.1em] bg-ink shadow-[0_2em_4em_-1em_rgba(0,0,0,0.55)] ${className}`}>
      <Plate variant={variant} label={false} />
      <div className="absolute inset-x-[6%] top-[3%] flex gap-[3%]">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/35">
            <span className={`block h-full bg-white ${i < progress ? "w-full" : i === progress ? "w-1/2" : "w-0"}`} />
          </span>
        ))}
      </div>
      <div className="absolute left-[6%] top-[6.5%] flex items-center gap-[0.5em] text-[0.8em] text-white mix-blend-difference">
        <span className="h-[1.9em] w-[1.9em] rounded-full border border-white/80 bg-white/20" />
        <span className="font-medium">{handle}</span>
        <span className="opacity-60">· concept</span>
      </div>
    </div>
  );
}
