// Christmas look for the December cards (owner, Dec 4 2026: "december or christmas vibe").
// Snow, string lights, hanging baubles and warm bokeh. Effects stay off faces: snow and bokeh sit
// behind the cutouts, lights and baubles stay in the header.

export const XMAS_RED = "#d7263d";
const BULBS = ["#ff4d5e", "#f6c845", "#39d98a", "#9db4ff"];

/** Deterministic pseudo-random, so every render is identical. */
const rand = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

/** Soft falling snow. `n` flakes spread over a w x h box. */
export const Snow = ({ w, h, n, seed = 1, opacity = 1, frame = 0, loop = 0 }: { w: number; h: number; n: number; seed?: number; opacity?: number; /** Video only: falls and sways. */ frame?: number; /** Video only: frames after which the snowfall repeats exactly. */ loop?: number }) => (
  <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, opacity, pointerEvents: "none" }}>
    <defs>
      <radialGradient id={`flake${seed}`}>
        <stop offset="0" stopColor="#fff" stopOpacity="1" />
        <stop offset="0.6" stopColor="#fff" stopOpacity="0.55" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </radialGradient>
    </defs>
    {Array.from({ length: n }).map((_, i) => {
      const r = 1.2 + rand(seed * 1000 + i * 3) ** 3 * 5.5;
      // looping: every flake falls a whole number of screens and sways a whole number of times per loop
      const fall = loop ? (Math.max(1, Math.round(((0.5 + r * 0.42) * loop) / (h + 20))) * (h + 20)) / loop : 0.5 + r * 0.42;
      const sway = loop ? (Math.PI * 2 * Math.max(1, Math.round(loop / (Math.PI * 56)))) / loop : 1 / 28;
      return (
        <circle
          key={i}
          cx={rand(seed * 1000 + i * 3 + 1) * w + (frame ? Math.sin(frame * sway + i) * (3 + r * 1.6) : 0)}
          cy={frame ? ((rand(seed * 1000 + i * 3 + 2) * h + frame * fall + 10) % (h + 20)) - 10 : rand(seed * 1000 + i * 3 + 2) * h}
          r={r}
          fill={`url(#flake${seed})`}
          opacity={0.35 + rand(seed * 77 + i) * 0.6}
        />
      );
    })}
  </svg>
);

/** Warm out-of-focus Christmas lights, for behind the featured builder. */
export const Bokeh = ({ w, h, n = 22, seed = 7 }: { w: number; h: number; n?: number; seed?: number }) => (
  <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
    {Array.from({ length: n }).map((_, i) => {
      const size = 18 + rand(seed + i * 5) * 46;
      const c = BULBS[i % BULBS.length];
      return (
        <div
          key={i}
          style={{
            position: "absolute",
            left: rand(seed + i * 5 + 1) * w - size / 2,
            top: rand(seed + i * 5 + 2) * h * 0.62 - size / 2,
            width: size,
            height: size,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${c} 0%, ${c}88 45%, transparent 72%)`,
            opacity: 0.16 + rand(seed + i * 5 + 3) * 0.22,
            filter: "blur(2px)",
          }}
        />
      );
    })}
  </div>
);

/** A string of lights sagging across the top of the poster. */
export const LightString = ({ w, y = 6, swags = 4, sag = 34, frame, colors = BULBS }: { /** Bulb colours, default multicolour. */ colors?: string[]; w: number; y?: number; swags?: number; sag?: number; /** Video only: bulbs twinkle. */ frame?: number }) => {
  const seg = w / swags;
  const d = Array.from({ length: swags })
    .map((_, i) => `${i === 0 ? `M0 ${y}` : ""} Q${seg * i + seg / 2} ${y + sag * 2} ${seg * (i + 1)} ${y}`)
    .join(" ");
  // bulbs along each swag (quadratic bezier points)
  const per = 7;
  const bulbs: { x: number; y: number; c: string }[] = [];
  for (let i = 0; i < swags; i++) {
    for (let k = 1; k < per; k++) {
      const t = k / per;
      const x0 = seg * i, x1 = seg * i + seg / 2, x2 = seg * (i + 1);
      const y0 = y, y1 = y + sag * 2, y2 = y;
      const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * x1 + t ** 2 * x2;
      const yy = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * y1 + t ** 2 * y2;
      bulbs.push({ x, y: yy, c: colors[(i * per + k) % colors.length] });
    }
  }
  // steady on stills; on video each bulb breathes between lo and hi, neighbours out of step
  const glow = (i: number, still: number, lo: number, hi: number) =>
    frame === undefined ? still : lo + (hi - lo) * (0.5 + 0.5 * Math.sin((frame / 45 + (i % 4) / 4) * Math.PI * 2));
  return (
    <svg width={w} height={y + sag + 40} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
      <path d={d} stroke="#0b1a12" strokeWidth={2.2} fill="none" opacity={0.9} />
      {bulbs.map((b, i) => (
        <g key={i} transform={`translate(${b.x} ${b.y})`}>
          <circle cx={0} cy={11} r={17} fill={b.c} opacity={glow(i, 0.22, 0.08, 0.5)} style={{ filter: "blur(5px)" }} />
          <rect x={-3} y={0} width={6} height={5} rx={1} fill="#2a3a30" />
          <ellipse cx={0} cy={11} rx={5} ry={7.5} fill={b.c} opacity={glow(i, 1, 0.45, 1)} />
          <ellipse cx={-1.6} cy={8.5} rx={1.5} ry={2.6} fill="#fff" opacity={0.7} />
        </g>
      ))}
    </svg>
  );
};

/** A shiny hanging bauble on a thread. */
export const Bauble = ({ x, len, r, color, k }: { x: number; len: number; r: number; color: string; k: number }) => (
  <svg width={r * 2 + 20} height={len + r * 2 + 20} style={{ position: "absolute", left: x - r - 10, top: 0, overflow: "visible", pointerEvents: "none" }}>
    <defs>
      <radialGradient id={`bb${k}`} cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
        <stop offset="0.18" stopColor={color} />
        <stop offset="1" stopColor="#000" stopOpacity="0.85" />
      </radialGradient>
      <linearGradient id={`cap${k}`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#b8860b" />
        <stop offset="0.5" stopColor="#fff0b0" />
        <stop offset="1" stopColor="#b8860b" />
      </linearGradient>
    </defs>
    <line x1={r + 10} y1={0} x2={r + 10} y2={len} stroke="#f6c845" strokeWidth={1.4} opacity={0.75} />
    <circle cx={r + 10} cy={len + r + 6} r={r * 1.6} fill={color} opacity={0.18} style={{ filter: "blur(8px)" }} />
    <rect x={r + 10 - r * 0.28} y={len} width={r * 0.56} height={r * 0.32} rx={2} fill={`url(#cap${k})`} />
    <circle cx={r + 10} cy={len + r + 6} r={r} fill={`url(#bb${k})`} />
    <path d={`M${10 + r * 0.25} ${len + r + 6} Q${r + 10} ${len + r * 1.35 + 6} ${r * 1.75 + 10} ${len + r + 6}`} stroke="#fff0b0" strokeWidth={1.6} fill="none" opacity={0.55} />
  </svg>
);

/** Gold snowflake icon. */
export const Snowflake = ({ size, color = "#f6c845", spin = 0 }: { size: number; color?: string; /** Degrees, for video. */ spin?: number }) => (
  <svg width={size} height={size} viewBox="-12 -12 24 24" style={{ filter: "drop-shadow(0 0 6px rgba(246,200,69,.6))" }}>
    {[0, 60, 120].map((a) => (
      <g key={a} transform={`rotate(${a + spin})`} stroke={color} strokeWidth={1.6} strokeLinecap="round" fill="none">
        <line x1={0} y1={-11} x2={0} y2={11} />
        <path d="M-3 -8 L0 -5.5 L3 -8 M-3 8 L0 5.5 L3 8" />
      </g>
    ))}
  </svg>
);

/** Soft snow drifts along the bottom edge. */
export const Drifts = ({ w, h }: { w: number; h: number }) => (
  <svg width={w} height={h} style={{ position: "absolute", left: 0, bottom: 0, pointerEvents: "none" }}>
    <defs>
      <linearGradient id="drift" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#dfe8ff" stopOpacity="0.32" />
        <stop offset="1" stopColor="#dfe8ff" stopOpacity="0.08" />
      </linearGradient>
    </defs>
    <path d={`M0 ${h * 0.55} C${w * 0.15} ${h * 0.2} ${w * 0.3} ${h * 0.7} ${w * 0.48} ${h * 0.42} S${w * 0.8} ${h * 0.15} ${w} ${h * 0.5} L${w} ${h} L0 ${h}Z`} fill="url(#drift)" />
    <path d={`M0 ${h * 0.8} C${w * 0.2} ${h * 0.55} ${w * 0.4} ${h * 0.9} ${w * 0.62} ${h * 0.68} S${w * 0.9} ${h * 0.6} ${w} ${h * 0.78} L${w} ${h} L0 ${h}Z`} fill="url(#drift)" />
  </svg>
);
