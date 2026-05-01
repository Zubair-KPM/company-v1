import { useEffect, useState } from "react";

type Stage = {
  id: string;
  title: string;
  caption: string;
  systems: { key: "duct" | "pipe" | "cable" | "sprinkler"; label: string; color: string }[];
  clashes: { x: number; y: number; label: string }[];
};

const stages: Stage[] = [
  {
    id: "s1",
    title: "1. HVAC Ductwork Layout",
    caption: "We model supply, return, and exhaust ducts with accurate sizing from heat-load calculations.",
    systems: [{ key: "duct", label: "HVAC Ducts", color: "oklch(0.7 0.16 55)" }],
    clashes: [],
  },
  {
    id: "s2",
    title: "2. Plumbing & Fire Systems",
    caption: "Chilled water, domestic, drainage, and sprinkler runs are routed through the same shared ceiling void.",
    systems: [
      { key: "duct", label: "HVAC Ducts", color: "oklch(0.7 0.16 55)" },
      { key: "pipe", label: "Plumbing", color: "oklch(0.55 0.15 230)" },
      { key: "sprinkler", label: "Sprinkler", color: "oklch(0.6 0.2 25)" },
    ],
    clashes: [],
  },
  {
    id: "s3",
    title: "3. Electrical & Cable Trays",
    caption: "Power, lighting, and low-voltage trays added — congestion appears in the plenum.",
    systems: [
      { key: "duct", label: "HVAC Ducts", color: "oklch(0.7 0.16 55)" },
      { key: "pipe", label: "Plumbing", color: "oklch(0.55 0.15 230)" },
      { key: "sprinkler", label: "Sprinkler", color: "oklch(0.6 0.2 25)" },
      { key: "cable", label: "Cable Trays", color: "oklch(0.65 0.14 145)" },
    ],
    clashes: [
      { x: 230, y: 110, label: "Duct × Tray" },
      { x: 430, y: 150, label: "Pipe × Sprinkler" },
      { x: 620, y: 120, label: "Duct × Pipe" },
    ],
  },
  {
    id: "s4",
    title: "4. Clash Detection",
    caption: "Navisworks clash report flags every interference — color-coded by severity for the BIM team.",
    systems: [
      { key: "duct", label: "HVAC Ducts", color: "oklch(0.7 0.16 55)" },
      { key: "pipe", label: "Plumbing", color: "oklch(0.55 0.15 230)" },
      { key: "sprinkler", label: "Sprinkler", color: "oklch(0.6 0.2 25)" },
      { key: "cable", label: "Cable Trays", color: "oklch(0.65 0.14 145)" },
    ],
    clashes: [
      { x: 230, y: 110, label: "Duct × Tray" },
      { x: 430, y: 150, label: "Pipe × Sprinkler" },
      { x: 620, y: 120, label: "Duct × Pipe" },
    ],
  },
  {
    id: "s5",
    title: "5. Coordinated & Clash-Free",
    caption: "Routes are re-elevated and offset. Final LOD 400 model — zero clashes, ready for fabrication.",
    systems: [
      { key: "duct", label: "HVAC Ducts", color: "oklch(0.7 0.16 55)" },
      { key: "pipe", label: "Plumbing", color: "oklch(0.55 0.15 230)" },
      { key: "sprinkler", label: "Sprinkler", color: "oklch(0.6 0.2 25)" },
      { key: "cable", label: "Cable Trays", color: "oklch(0.65 0.14 145)" },
    ],
    clashes: [],
  },
];

export default function MepAnimation() {
  const [stageIdx, setStageIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setStageIdx((i) => (i + 1) % stages.length), 3500);
    return () => clearInterval(t);
  }, [paused]);

  const stage = stages[stageIdx];
  const showDuct = stage.systems.some((s) => s.key === "duct");
  const showPipe = stage.systems.some((s) => s.key === "pipe");
  const showSprinkler = stage.systems.some((s) => s.key === "sprinkler");
  const showCable = stage.systems.some((s) => s.key === "cable");
  const isCoordinated = stage.id === "s5";

  return (
    <section className="relative overflow-hidden bg-heading py-24">
      <div className="absolute inset-0 -z-0 opacity-[0.07]" style={{
        backgroundImage: "linear-gradient(oklch(0.7 0.16 55) 1px, transparent 1px), linear-gradient(90deg, oklch(0.7 0.16 55) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }} />
      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent-pop/15 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-accent-pop">
            ▶ Watch It Work
          </span>
          <h2 className="mt-4 text-3xl font-bold text-background md:text-4xl">
            See Our <span className="text-accent-pop">MEP Coordination</span> in Motion
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-background/70">
            Watch how Synfra Tech layers HVAC, plumbing, sprinkler, and electrical systems — detects every clash — and delivers a fully coordinated, fabrication-ready BIM model.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[3fr_2fr]">
          {/* Animation viewport */}
          <div
            className="relative overflow-hidden rounded-2xl border border-accent-pop/30 bg-[oklch(0.18_0.03_255)] shadow-2xl"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {/* Stage chip */}
            <div className="absolute left-4 top-4 z-10 rounded-full bg-accent-pop px-3 py-1 text-xs font-bold text-heading shadow">
              Stage {stageIdx + 1} / {stages.length}
            </div>
            {isCoordinated && (
              <div className="absolute right-4 top-4 z-10 flex items-center gap-1.5 rounded-full bg-[oklch(0.65_0.14_145)] px-3 py-1 text-xs font-bold text-heading shadow">
                <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-heading" />
                CLASH-FREE
              </div>
            )}

            <svg viewBox="0 0 800 360" className="block h-auto w-full">
              {/* Ceiling slab */}
              <rect x="0" y="0" width="800" height="30" fill="oklch(0.25 0.02 255)" />
              <rect x="0" y="330" width="800" height="30" fill="oklch(0.25 0.02 255)" />
              {/* faint plenum grid */}
              <g opacity="0.15" stroke="oklch(0.7 0.16 55)" strokeWidth="0.5">
                {Array.from({ length: 16 }).map((_, i) => (
                  <line key={i} x1={i * 50} y1="30" x2={i * 50} y2="330" />
                ))}
                {Array.from({ length: 7 }).map((_, i) => (
                  <line key={i} x1="0" y1={30 + i * 50} x2="800" y2={30 + i * 50} />
                ))}
              </g>

              {/* HVAC Duct (rectangular) */}
              {showDuct && (
                <g style={{ animation: "mep-fade-in 0.6s ease-out" }}>
                  <rect x="40" y="80" width="720" height="36" rx="3"
                    fill="oklch(0.7 0.16 55)" fillOpacity="0.25"
                    stroke="oklch(0.7 0.16 55)" strokeWidth="2" />
                  <rect x="40" y="80" width="720" height="36" rx="3"
                    fill="none" stroke="oklch(0.85 0.12 55)" strokeWidth="0.5" strokeDasharray="4 4" />
                  {/* duct branch */}
                  <rect x="300" y="116" width="36" height={isCoordinated ? "60" : "100"} rx="3"
                    fill="oklch(0.7 0.16 55)" fillOpacity="0.25"
                    stroke="oklch(0.7 0.16 55)" strokeWidth="2"
                    style={{ transition: "height 0.8s ease" }} />
                </g>
              )}

              {/* Plumbing pipes */}
              {showPipe && (
                <g style={{ animation: "mep-fade-in 0.6s ease-out" }}>
                  <line x1="20" y1={isCoordinated ? 200 : 150} x2="780" y2={isCoordinated ? 200 : 150}
                    stroke="oklch(0.55 0.15 230)" strokeWidth="8" strokeLinecap="round"
                    style={{ transition: "all 0.8s ease" }} />
                  <line x1="20" y1={isCoordinated ? 220 : 170} x2="780" y2={isCoordinated ? 220 : 170}
                    stroke="oklch(0.45 0.14 230)" strokeWidth="6" strokeLinecap="round"
                    style={{ transition: "all 0.8s ease" }} />
                </g>
              )}

              {/* Sprinkler */}
              {showSprinkler && (
                <g style={{ animation: "mep-fade-in 0.6s ease-out" }}>
                  <line x1="20" y1={isCoordinated ? 250 : 155} x2="780" y2={isCoordinated ? 250 : 155}
                    stroke="oklch(0.6 0.2 25)" strokeWidth="5" strokeLinecap="round"
                    style={{ transition: "all 0.8s ease" }} />
                  {[150, 350, 550, 700].map((cx) => (
                    <circle key={cx} cx={cx} cy={isCoordinated ? 258 : 163} r="4"
                      fill="oklch(0.6 0.2 25)"
                      style={{ transition: "all 0.8s ease" }} />
                  ))}
                </g>
              )}

              {/* Cable trays */}
              {showCable && (
                <g style={{ animation: "mep-fade-in 0.6s ease-out" }}>
                  <rect x="40" y={isCoordinated ? 280 : 120} width="720" height="14" rx="2"
                    fill="oklch(0.65 0.14 145)" fillOpacity="0.3"
                    stroke="oklch(0.65 0.14 145)" strokeWidth="2"
                    style={{ transition: "y 0.8s ease" }} />
                  {/* tray rungs */}
                  {Array.from({ length: 18 }).map((_, i) => (
                    <line key={i} x1={50 + i * 40} y1={isCoordinated ? 280 : 120}
                      x2={50 + i * 40} y2={isCoordinated ? 294 : 134}
                      stroke="oklch(0.65 0.14 145)" strokeWidth="1"
                      style={{ transition: "all 0.8s ease" }} />
                  ))}
                </g>
              )}

              {/* Clash markers */}
              {stage.clashes.map((c, i) => (
                <g key={i} style={{ animation: "mep-pop 0.4s ease-out backwards", animationDelay: `${i * 0.15}s` }}>
                  <circle cx={c.x} cy={c.y} r="18" fill="oklch(0.6 0.25 25)" fillOpacity="0.2">
                    <animate attributeName="r" from="14" to="26" dur="1.2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" from="0.5" to="0" dur="1.2s" repeatCount="indefinite" />
                  </circle>
                  <circle cx={c.x} cy={c.y} r="9" fill="oklch(0.6 0.25 25)" stroke="white" strokeWidth="2" />
                  <text x={c.x} y={c.y + 3} textAnchor="middle" fontSize="11" fontWeight="800" fill="white">!</text>
                  <text x={c.x} y={c.y - 24} textAnchor="middle" fontSize="10" fontWeight="700"
                    fill="oklch(0.95 0.05 25)" style={{ paintOrder: "stroke", stroke: "oklch(0.18 0.03 255)", strokeWidth: 3 }}>
                    {c.label}
                  </text>
                </g>
              ))}

              {/* Coordinated check */}
              {isCoordinated && (
                <g style={{ animation: "mep-pop 0.6s ease-out" }}>
                  <circle cx="400" cy="60" r="22" fill="oklch(0.65 0.14 145)" />
                  <path d="M388 60 L397 69 L413 52" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              )}
            </svg>

            {/* Caption strip */}
            <div className="border-t border-accent-pop/20 bg-[oklch(0.15_0.02_255)] p-5">
              <h3 className="text-base font-bold text-background">{stage.title}</h3>
              <p className="mt-1 text-sm text-background/70">{stage.caption}</p>
            </div>
          </div>

          {/* Side panel */}
          <div className="flex flex-col gap-4">
            {/* Legend */}
            <div className="rounded-2xl border border-background/10 bg-[oklch(0.22_0.03_255)] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-background/60">Active Systems</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {[
                  { key: "duct", label: "HVAC Ducts", color: "oklch(0.7 0.16 55)" },
                  { key: "pipe", label: "Plumbing", color: "oklch(0.55 0.15 230)" },
                  { key: "sprinkler", label: "Sprinkler", color: "oklch(0.6 0.2 25)" },
                  { key: "cable", label: "Cable Trays", color: "oklch(0.65 0.14 145)" },
                ].map((s) => {
                  const on = stage.systems.some((x) => x.key === s.key);
                  return (
                    <div key={s.key} className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-opacity ${on ? "opacity-100" : "opacity-30"}`}>
                      <span className="h-3 w-3 rounded-sm" style={{ background: s.color }} />
                      <span className="text-background">{s.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Stage stepper */}
            <div className="rounded-2xl border border-background/10 bg-[oklch(0.22_0.03_255)] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-background/60">Workflow</p>
              <div className="mt-3 space-y-1.5">
                {stages.map((s, i) => {
                  const active = i === stageIdx;
                  return (
                    <button
                      key={s.id}
                      onClick={() => setStageIdx(i)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                        active ? "bg-accent-pop text-heading" : "text-background/80 hover:bg-background/5"
                      }`}
                    >
                      <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        active ? "bg-heading text-accent-pop" : "bg-background/10"
                      }`}>
                        {i + 1}
                      </span>
                      <span className="truncate font-medium">{s.title.replace(/^\d+\.\s/, "")}</span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-xs text-background/50">
                {paused ? "⏸ Paused — hover off to resume" : "▶ Auto-playing · hover to pause"}
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes mep-fade-in {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes mep-pop {
          0% { opacity: 0; transform: scale(0.6); transform-origin: center; }
          100% { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </section>
  );
}
