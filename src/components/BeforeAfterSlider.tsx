import { useRef, useState } from "react";

export default function BeforeAfterSlider() {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement | null>(null);
  const dragging = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-24 lg:px-8">
      <div className="text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-pop">
          ◆ Before / After
        </span>
        <h2 className="mt-3 text-3xl font-bold text-heading md:text-4xl">
          From <span className="text-gradient-accent">Tangled Drawings</span> to a Clash-Free Model
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
          Drag the slider to see how Synfra Tech transforms uncoordinated MEP layouts into a precise, construction-ready BIM model.
        </p>
      </div>

      <div
        ref={ref}
        className="mt-12 relative h-[420px] w-full select-none overflow-hidden rounded-3xl border border-border shadow-brand"
        onMouseDown={(e) => {
          dragging.current = true;
          updateFromClientX(e.clientX);
        }}
        onMouseMove={(e) => dragging.current && updateFromClientX(e.clientX)}
        onMouseUp={() => (dragging.current = false)}
        onMouseLeave={() => (dragging.current = false)}
        onTouchStart={(e) => updateFromClientX(e.touches[0].clientX)}
        onTouchMove={(e) => updateFromClientX(e.touches[0].clientX)}
      >
        {/* AFTER (background = clean) */}
        <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.18_0.04_255)] to-[oklch(0.25_0.06_255)]">
          <CleanBim />
          <div className="absolute bottom-4 right-4 rounded-full bg-accent-pop px-3 py-1 text-xs font-bold text-heading">
            AFTER · Clash-Free LOD 400
          </div>
        </div>

        {/* BEFORE clipped */}
        <div
          className="absolute inset-0 bg-[oklch(0.15_0.02_255)]"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <MessyBim />
          <div className="absolute bottom-4 left-4 rounded-full bg-background/90 px-3 py-1 text-xs font-bold text-heading">
            BEFORE · Uncoordinated
          </div>
        </div>

        {/* Slider handle */}
        <div className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-accent-pop" style={{ left: `${pos}%` }}>
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-accent-pop text-heading shadow-glow">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function MessyBim() {
  return (
    <svg viewBox="0 0 800 420" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="msgrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="oklch(1 0 0 / 0.05)" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="800" height="420" fill="url(#msgrid)" />
      {/* Tangled lines */}
      {Array.from({ length: 12 }).map((_, i) => {
        const colors = ["oklch(0.7 0.16 55)", "oklch(0.5 0.18 255)", "oklch(0.65 0.18 140)", "oklch(0.7 0.2 25)"];
        return (
          <path
            key={i}
            d={`M ${20 + i * 10} ${30 + i * 25} Q ${200 + i * 30} ${i * 40} ${500 - i * 20} ${300 - i * 15} T 780 ${100 + i * 22}`}
            stroke={colors[i % colors.length]}
            strokeWidth="3"
            fill="none"
            opacity="0.85"
          />
        );
      })}
      {/* Clash markers */}
      {[
        [180, 140],
        [340, 220],
        [520, 100],
        [620, 280],
        [260, 320],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="14" fill="oklch(0.6 0.25 25)" />
          <text x={cx} y={cy + 5} textAnchor="middle" fill="white" fontSize="14" fontWeight="700">!</text>
          <circle cx={cx} cy={cy} r="14" fill="none" stroke="oklch(0.6 0.25 25)" strokeWidth="2" className="animate-pulse-ring" style={{ transformOrigin: `${cx}px ${cy}px` }} />
        </g>
      ))}
    </svg>
  );
}

function CleanBim() {
  return (
    <svg viewBox="0 0 800 420" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="cgrid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="oklch(0.7 0.16 55 / 0.15)" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="800" height="420" fill="url(#cgrid)" />
      {/* Neat parallel runs */}
      {[80, 140, 200, 260, 320].map((y, i) => (
        <g key={i}>
          <line x1="40" y1={y} x2="760" y2={y} stroke={["oklch(0.7 0.16 55)", "oklch(0.5 0.18 255)", "oklch(0.65 0.18 140)", "oklch(0.85 0.16 90)", "oklch(0.7 0.18 320)"][i]} strokeWidth="6" strokeLinecap="round" />
          <text x="50" y={y - 8} fill="oklch(1 0 0 / 0.6)" fontSize="10" fontWeight="600">
            {["DUCT-A1 · 600x400", "CHWS · DN150", "ELEC TRAY · 300mm", "DRAIN · DN100", "FIRE · DN80"][i]}
          </text>
        </g>
      ))}
      {/* Vertical risers */}
      {[160, 380, 600].map((x) => (
        <line key={x} x1={x} y1="60" x2={x} y2="360" stroke="oklch(1 0 0 / 0.25)" strokeWidth="2" strokeDasharray="4 4" />
      ))}
      {/* Check marks */}
      {[
        [200, 380],
        [420, 380],
        [620, 380],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="13" fill="oklch(0.6 0.18 145)" />
          <path d={`M ${cx - 6} ${cy} l 4 4 l 8 -8`} fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
    </svg>
  );
}
