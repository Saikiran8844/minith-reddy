import type { Stage } from "@/lib/content";

/**
 * Clean abstract process diagrams for the 8-step campaign workflow.
 * No fake handles, metrics, captions or "concept" labels.
 */

const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`rounded-[0.9em] border border-ink/10 bg-bone text-ink shadow-[0_1.6em_3em_-1.2em_rgba(0,0,0,0.6)] ${className}`}>
    {children}
  </div>
);

function Feed() {
  const platforms = ["Instagram", "Facebook", "YouTube Shorts", "Regional Reels", "Creator Lists", "Hashtag Search"];
  return (
    <Card className="w-[30em] max-w-full p-[1.6em]">
      <p className="eyebrow opacity-70">Discovery channels</p>
      <div className="mt-[1.2em] grid grid-cols-2 gap-[0.7em]">
        {platforms.map((p, i) => (
          <div
            key={p}
            data-art-bit
            className={`flex items-center justify-between rounded-[0.6em] px-[1em] py-[0.85em] text-[0.95em] ${
              i === 0 ? "bg-flare text-ink font-medium" : "bg-ink/[0.06]"
            }`}
          >
            <span>{p}</span>
            <span aria-hidden="true">→</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function Profile() {
  const rows = ["Audience fit", "Content category", "Engagement", "Reach", "Brand relevance"];
  return (
    <Card className="w-[30em] max-w-full p-[1.6em]">
      <div className="flex items-center gap-[1em]">
        <span className="flex h-[3.2em] w-[3.2em] shrink-0 items-center justify-center rounded-full bg-flare text-[1.1em] font-bold text-ink">
          02
        </span>
        <div>
          <p className="text-[1.3em] font-semibold leading-tight">Creator screening</p>
          <p className="text-[0.9em] opacity-70">Fit &amp; relevance criteria</p>
        </div>
      </div>
      <ul className="mt-[1.4em] space-y-[0.7em]">
        {rows.map((r) => (
          <li key={r} data-art-bit className="flex items-center justify-between border-t border-ink/10 pt-[0.7em] text-[1em]">
            <span>{r}</span>
            <span className="flex h-[1.5em] w-[1.5em] items-center justify-center rounded-full bg-ink text-[0.8em] text-bone" aria-hidden="true">
              ✓
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function DM() {
  const steps = [
    { label: "Intro", text: "Personalised first message referencing the creator's content style." },
    { label: "Context", text: "Clear campaign purpose and why their audience fits the brand." },
    { label: "Next step", text: "Sharing requirements and timeline to open a conversation." },
  ];
  return (
    <Card className="w-[30em] max-w-full overflow-hidden">
      <div className="flex items-center gap-[0.8em] border-b border-ink/10 px-[1.4em] py-[1em]">
        <span className="h-[0.7em] w-[0.7em] rounded-full bg-flare" aria-hidden="true" />
        <p className="font-semibold">Outreach sequence</p>
      </div>
      <div className="space-y-[0.9em] p-[1.4em]">
        {steps.map((s, i) => (
          <div
            key={s.label}
            data-art-bit
            className={`rounded-[0.9em] px-[1.1em] py-[0.8em] text-[0.95em] leading-snug ${
              i === 0 ? "bg-flare text-ink" : "bg-ink/[0.06]"
            }`}
          >
            <p className="text-[0.75em] font-semibold uppercase tracking-[0.14em] opacity-75">{s.label}</p>
            <p className="mt-[0.25em]">{s.text}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

function Brief() {
  const fields = ["Pricing", "Deliverables", "Timelines", "Posting requirements", "Campaign expectations"];
  return (
    <Card className="w-[30em] max-w-full p-[1.8em]">
      <p className="eyebrow opacity-70">Collaboration agreement</p>
      <p className="serif mt-[0.4em] text-[2.2em] italic leading-none">Terms, aligned.</p>
      <div className="mt-[1.4em] space-y-[0.65em]">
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
        <span className="h-[0.5em] w-[0.5em] rounded-full bg-flare" aria-hidden="true" />
        Deal confirmed
      </div>
    </Card>
  );
}

function Collab() {
  const items = [
    "Content format aligned to campaign objective",
    "Key product points & brand mention shared",
    "Creator keeps their natural voice & style",
    "Target posting window agreed",
  ];
  return (
    <Card className="w-[30em] max-w-full p-[1.6em]">
      <p className="eyebrow opacity-70">Content alignment</p>
      <p className="serif mt-[0.35em] text-[2em] italic leading-none">Briefed for fit.</p>
      <ul className="mt-[1.3em] space-y-[0.8em]">
        {items.map((r) => (
          <li key={r} data-art-bit className="flex gap-[0.7em] border-t border-ink/10 pt-[0.75em] text-[0.98em] leading-snug">
            <span className="font-bold text-flare" aria-hidden="true">✓</span>
            <span>{r}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function Parcel() {
  return (
    <div className="relative w-[30em] max-w-full">
      <div className="relative mx-auto h-[13em] w-[18em]">
        <div data-art-bit className="absolute inset-x-0 bottom-0 h-[9em] rounded-b-[0.4em] bg-clay" />
        <div data-art-bit className="absolute inset-x-0 bottom-[9em] h-[2.2em] origin-bottom bg-[#b08c65]" />
        <div className="absolute bottom-0 left-1/2 h-[11.2em] w-[2em] -translate-x-1/2 bg-flare" />
        <div data-art-bit className="absolute bottom-[1.8em] left-[1.2em] rounded-[0.3em] bg-bone px-[0.8em] py-[0.35em] text-[0.8em] font-medium text-ink">
          Dispatch
        </div>
      </div>
      <div className="mt-[1.5em] grid grid-cols-2 gap-[0.8em]">
        {["Product dispatched", "Payment coordinated"].map((t) => (
          <Card key={t} className="flex items-center gap-[0.6em] px-[1em] py-[0.8em] text-[0.92em]">
            <span data-art-bit className="flex h-[1.4em] w-[1.4em] shrink-0 items-center justify-center rounded-full bg-flare text-[0.75em] font-bold" aria-hidden="true">
              ✓
            </span>
            <span>{t}</span>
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
    <Card className="w-[30em] max-w-full p-[1.6em]">
      <div className="flex items-baseline justify-between">
        <p className="serif text-[2em] italic leading-none">Posting schedule</p>
        <p className="eyebrow text-[0.7em] opacity-65">Tracked</p>
      </div>
      <div className="mt-[1.2em] grid grid-cols-7 gap-[0.4em] text-center text-[0.8em]">
        {days.map((d, i) => (
          <span key={i} className="opacity-65">{d}</span>
        ))}
        {Array.from({ length: 28 }).map((_, i) => (
          <span
            key={i}
            data-art-bit={posts.includes(i) ? "" : undefined}
            className={`flex aspect-square items-center justify-center rounded-[0.4em] ${
              posts.includes(i) ? "bg-flare font-semibold text-ink" : "bg-ink/[0.06]"
            }`}
          >
            {i + 1}
          </span>
        ))}
      </div>
      <p data-art-bit className="mt-[1.2em] text-[0.95em]">Follow-up through to final delivery</p>
    </Card>
  );
}

function Growth() {
  const nodes = [
    [50, 50],
    [18, 22],
    [82, 20],
    [12, 70],
    [88, 72],
    [34, 88],
    [66, 90],
    [30, 40],
    [72, 42],
    [50, 14],
  ];
  return (
    <div className="relative h-[24em] w-[30em] max-w-full">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="none" aria-hidden="true">
        {nodes.slice(1).map(([x, y], i) => (
          <line
            key={i}
            data-art-line
            x1="50"
            y1="50"
            x2={x}
            y2={y}
            stroke="#eee7da"
            strokeOpacity="0.4"
            strokeWidth="0.4"
            pathLength={1}
            strokeDasharray="1"
          />
        ))}
      </svg>
      {nodes.map(([x, y], i) => (
        <span
          key={i}
          data-art-bit
          aria-hidden="true"
          className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full ${
            i === 0 ? "bg-flare" : "border border-bone/70 bg-ink"
          }`}
          style={{ left: `${x}%`, top: `${y}%`, width: i === 0 ? "4.8em" : "2.2em", height: i === 0 ? "4.8em" : "2.2em" }}
        />
      ))}
      <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[0.82em] font-bold text-ink">
        1,000+
      </p>
      <p className="absolute bottom-[-2em] left-0 right-0 text-center text-[0.88em] text-bone/75">
        Repeat collaborations across South India
      </p>
    </div>
  );
}

export default function Artifact({ kind }: { kind: Stage["artifact"] }) {
  switch (kind) {
    case "feed":
      return <Feed />;
    case "profile":
      return <Profile />;
    case "dm":
      return <DM />;
    case "brief":
      return <Brief />;
    case "collab":
      return <Collab />;
    case "parcel":
      return <Parcel />;
    case "calendar":
      return <Calendar />;
    case "growth":
      return <Growth />;
  }
}
