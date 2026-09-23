import type { Stage } from "@/lib/content";
import Plate, { type PlateVariant } from "./Plate";

/**
 * UI "artifacts" for each campaign-workflow stage. They illustrate the process
 * (feeds, profiles, messages, briefs, parcels, calendars) — all conceptual,
 * with no real creators, clients, prices or metrics.
 */

const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`rounded-[0.9em] border border-ink/10 bg-bone text-ink shadow-[0_1.6em_3em_-1.2em_rgba(0,0,0,0.6)] ${className}`}>{children}</div>
);

const Avatar = ({ tone = "#c7a27a", size = "2.6em" }: { tone?: string; size?: string }) => (
  <span className="block shrink-0 rounded-full" style={{ width: size, height: size, background: tone }} />
);

function Feed() {
  const v: PlateVariant[] = ["drop", "voice", "review", "shelf", "reel", "unbox", "grid", "route", "drop"];
  return (
    <div className="relative">
      <div className="grid w-[30em] grid-cols-3 gap-[0.4em]">
        {v.map((p, i) => (
          <div key={i} data-art-bit className="aspect-square overflow-hidden text-[0.34em]">
            <Plate variant={p} label={false} />
          </div>
        ))}
      </div>
      <div data-art-bit className="absolute -right-[3em] -top-[2em] flex items-center gap-[0.6em] rounded-full bg-ink px-[1.1em] py-[0.7em] text-[0.95em] text-bone">
        <svg viewBox="0 0 24 24" className="h-[1.1em] w-[1.1em]" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
        Instagram · Facebook · more
      </div>
    </div>
  );
}

function Profile() {
  const rows = ["Audience fit", "Content category", "Engagement", "Reach", "Brand relevance"];
  return (
    <Card className="w-[30em] p-[1.6em]">
      <div className="flex items-center gap-[1em]">
        <Avatar tone="#ff5a2b" size="3.6em" />
        <div>
          <p className="text-[1.3em] font-semibold leading-tight">Creator profile</p>
          <p className="text-[0.9em] opacity-60">Research checklist — concept</p>
        </div>
      </div>
      <ul className="mt-[1.4em] space-y-[0.7em]">
        {rows.map((r) => (
          <li key={r} data-art-bit className="flex items-center justify-between border-t border-ink/10 pt-[0.7em] text-[1em]">
            {r}
            <span className="flex h-[1.5em] w-[1.5em] items-center justify-center rounded-full bg-ink text-[0.8em] text-bone">✓</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function DM() {
  const msgs = [
    { me: true, t: "Hi! Loved your recent content — we think your audience is a great fit for a brand collaboration." },
    { me: false, t: "Thanks! Happy to hear more. What are you planning?" },
    { me: true, t: "Sharing the campaign idea and requirements now ✦" },
  ];
  return (
    <Card className="w-[30em] overflow-hidden">
      <div className="flex items-center gap-[0.8em] border-b border-ink/10 px-[1.4em] py-[1em]">
        <Avatar size="2.2em" />
        <p className="font-semibold">creator</p>
        <span className="ml-auto text-[0.8em] opacity-50">concept thread</span>
      </div>
      <div className="space-y-[0.8em] p-[1.4em]">
        {msgs.map((m, i) => (
          <p
            key={i}
            data-art-bit
            className={`max-w-[80%] rounded-[1.1em] px-[1em] py-[0.7em] text-[0.98em] leading-snug ${
              m.me ? "ml-auto rounded-br-[0.3em] bg-flare text-ink" : "rounded-bl-[0.3em] bg-ink/10"
            }`}
          >
            {m.t}
          </p>
        ))}
      </div>
    </Card>
  );
}

function Brief() {
  const fields = ["Pricing", "Deliverables", "Timelines", "Posting requirements", "Campaign expectations"];
  return (
    <Card className="w-[30em] p-[1.8em]">
      <p className="eyebrow opacity-60">Collaboration brief — concept</p>
      <p className="serif mt-[0.4em] text-[2.2em] italic leading-none">Terms, agreed.</p>
      <div className="mt-[1.4em] space-y-[0.6em]">
        {fields.map((f) => (
          <div key={f} data-art-bit className="flex items-center gap-[0.8em]">
            <span className="w-[11em] text-[0.95em]">{f}</span>
            <span className="h-[0.55em] flex-1 rounded-full bg-ink/10">
              <span className="block h-full w-full origin-left rounded-full bg-ink" data-art-fill />
            </span>
          </div>
        ))}
      </div>
      <div data-art-bit className="mt-[1.6em] inline-flex items-center gap-[0.6em] rounded-full bg-ink px-[1.1em] py-[0.55em] text-[0.9em] text-bone">
        <span className="h-[0.5em] w-[0.5em] rounded-full bg-flare" /> Deal confirmed
      </div>
    </Card>
  );
}

function Collab() {
  return (
    <div className="relative flex items-end gap-[1em]">
      <div data-art-bit className="w-[13em] text-[1em]">
        <div className="aspect-[9/16] overflow-hidden rounded-[1em]">
          <Plate variant="voice" label={false} />
        </div>
      </div>
      <Card className="w-[16em] p-[1.3em]">
        <p className="eyebrow opacity-60">Content requirements</p>
        {["Product in first frames", "Brand mention", "Aligned to campaign objective", "Scheduled date"].map((r) => (
          <p key={r} data-art-bit className="mt-[0.8em] flex gap-[0.6em] text-[0.95em] leading-snug">
            <span className="text-flare">✓</span> {r}
          </p>
        ))}
      </Card>
    </div>
  );
}

function Parcel() {
  return (
    <div className="relative w-[30em]">
      <div className="relative mx-auto h-[15em] w-[20em]">
        <div data-art-bit className="absolute inset-x-0 bottom-0 h-[10em] bg-clay" />
        <div data-art-bit className="absolute inset-x-0 bottom-[10em] h-[2.4em] origin-bottom bg-[#b08c65]" />
        <div className="absolute bottom-0 left-1/2 h-[12.4em] w-[2.2em] -translate-x-1/2 bg-flare/90" />
        <div data-art-bit className="absolute bottom-[2em] left-[1.4em] rounded-[0.3em] bg-bone px-[0.8em] py-[0.4em] text-[0.8em] text-ink">
          To: creator
        </div>
      </div>
      <div className="mt-[1.6em] grid grid-cols-2 gap-[0.8em]">
        {["Product dispatched", "Payment coordinated"].map((t) => (
          <Card key={t} className="flex items-center gap-[0.6em] px-[1em] py-[0.8em] text-[0.95em]">
            <span data-art-bit className="flex h-[1.4em] w-[1.4em] items-center justify-center rounded-full bg-flare text-[0.75em]">✓</span>
            {t}
          </Card>
        ))}
      </div>
    </div>
  );
}

function Calendar() {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const posts = [2, 4, 9, 11, 16, 18, 23];
  return (
    <Card className="w-[30em] p-[1.6em]">
      <div className="flex items-baseline justify-between">
        <p className="serif text-[2em] italic leading-none">Posting schedule</p>
        <p className="text-[0.8em] opacity-50">concept</p>
      </div>
      <div className="mt-[1.2em] grid grid-cols-7 gap-[0.4em] text-center text-[0.8em]">
        {days.map((d, i) => (
          <span key={i} className="opacity-50">{d}</span>
        ))}
        {Array.from({ length: 28 }).map((_, i) => (
          <span
            key={i}
            data-art-bit={posts.includes(i) ? "" : undefined}
            className={`flex aspect-square items-center justify-center rounded-[0.4em] ${
              posts.includes(i) ? "bg-flare text-ink" : "bg-ink/[0.06]"
            }`}
          >
            {i + 1}
          </span>
        ))}
      </div>
      <p data-art-bit className="mt-[1.2em] text-[0.95em]">Follow-up → final content delivered</p>
    </Card>
  );
}

function Growth() {
  // A creator network: nodes appear and connect back to the brand at the centre.
  const nodes = [
    [50, 50], [18, 22], [82, 20], [12, 70], [88, 72], [34, 88], [66, 90], [30, 40], [72, 42], [50, 14],
  ];
  return (
    <div className="relative h-[24em] w-[30em]">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="none">
        {nodes.slice(1).map(([x, y], i) => (
          <line key={i} data-art-line x1="50" y1="50" x2={x} y2={y} stroke="#eee7da" strokeOpacity="0.35" strokeWidth="0.35" pathLength={1} strokeDasharray="1" />
        ))}
      </svg>
      {nodes.map(([x, y], i) => (
        <span
          key={i}
          data-art-bit
          className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full ${i === 0 ? "bg-flare" : "border border-bone/60 bg-ink"}`}
          style={{ left: `${x}%`, top: `${y}%`, width: i === 0 ? "4.5em" : "2.2em", height: i === 0 ? "4.5em" : "2.2em" }}
        />
      ))}
      <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[0.8em] font-semibold text-ink">Brand</p>
      <p className="absolute bottom-[-2.4em] left-0 text-[0.85em] text-bone/60">Concept — a dependable pipeline for future campaigns</p>
    </div>
  );
}

export default function Artifact({ kind }: { kind: Stage["artifact"] }) {
  switch (kind) {
    case "feed": return <Feed />;
    case "profile": return <Profile />;
    case "dm": return <DM />;
    case "brief": return <Brief />;
    case "collab": return <Collab />;
    case "parcel": return <Parcel />;
    case "calendar": return <Calendar />;
    case "growth": return <Growth />;
  }
}
