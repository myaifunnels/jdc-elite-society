import { FrameShine, MONTH_LIVE_FRAMES, useLive } from "./live";
import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { monthName, rankingFor } from "./roster";
import { BRAND, CROWN_EVERY, Crown, DISPLAY, GoldText, Grain, INK, LABEL, OpenSlot, Stars, fontFaces } from "./Poster";
import { Entry, FacePhoto, Label, RisingCard, Spotlight } from "./LeaderboardPoster";

/**
 * 2:3 portrait leaderboard (owner, Dec 3) with "live" metal: gold / silver / bronze frames that shine,
 * a light sweep that runs across each medal card, and a soft pulsing glow. Renders as a still (frame
 * LOOP * 0.33) or as a looping MP4.
 */
export const LOOP = 120;

type Rank = 1 | 2 | 3;
const METAL: Record<Rank, { frame: string; text: string; glow: string; name: string }> = {
  1: {
    frame: "linear-gradient(135deg, #7a560c 0%, #fff3b8 16%, #d4a12a 32%, #fff7d1 48%, #b8860b 64%, #ffe08a 80%, #6e4d0a 100%)",
    text: "linear-gradient(180deg, #fffbe6 0%, #ffe08a 30%, #f6c845 55%, #b8860b 100%)",
    glow: "246,200,69",
    name: "GOLD",
  },
  2: {
    frame: "linear-gradient(135deg, #5c6370 0%, #ffffff 16%, #a9b2bf 32%, #f4f7fb 48%, #7d8696 64%, #e6ebf2 80%, #4f5562 100%)",
    text: "linear-gradient(180deg, #ffffff 0%, #eef2f7 30%, #b9c2cf 60%, #7d8797 100%)",
    glow: "205,215,230",
    name: "SILVER",
  },
  3: {
    frame: "linear-gradient(135deg, #4a2610 0%, #ffd2a8 16%, #b0682e 32%, #ffe0c2 48%, #8a4a1c 64%, #e3a06a 80%, #3f200d 100%)",
    text: "linear-gradient(180deg, #ffe9d6 0%, #f0b27a 35%, #c47a3a 65%, #8a4a1c 100%)",
    glow: "227,140,80",
    name: "BRONZE",
  },
};

const MetalText = ({ rank, children, style }: { rank: Rank; children: React.ReactNode; style?: React.CSSProperties }) => (
  <span style={{ background: METAL[rank].text, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", ...style }}>{children}</span>
);

/** 0..1 position of the light sweep for a card; each medal starts a little later. */
const sweep = (frame: number, delay: number) => {
  const t = (((frame - delay) % LOOP) + LOOP) % LOOP;
  return t / (LOOP * 0.55); // runs during the first 55% of the loop, rests off-card after
};

const Sparkle = ({ x, y, size, phase, frame }: { x: number; y: number; size: number; phase: number; frame: number }) => {
  const k = Math.max(0, Math.sin(((frame / LOOP) * 2 + phase) * Math.PI * 2));
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ position: "absolute", left: x - size / 2, top: y - size / 2, opacity: k, transform: `scale(${0.4 + k * 0.6}) rotate(${k * 45}deg)`, filter: "drop-shadow(0 0 6px rgba(255,240,180,.9))" }}>
      <path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z" fill="#fffbe6" />
    </svg>
  );
};

const MedalBadge = ({ rank, size, frame }: { rank: Rank; size: number; frame: number }) => {
  const p = sweep(frame, (rank - 1) * 10) * 160 - 30;
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        padding: size * 0.07,
        background: `linear-gradient(115deg, transparent ${p - 14}%, rgba(255,255,255,.95) ${p}%, transparent ${p + 14}%), ${METAL[rank].frame}`,
        boxShadow: `0 0 ${size * 0.4}px rgba(${METAL[rank].glow},.65), 0 8px 18px rgba(0,0,0,.7)`,
        boxSizing: "border-box",
      }}
    >
      <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #1b2a66, #050a1f 70%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <MetalText rank={rank} style={{ fontFamily: DISPLAY, fontSize: size * 0.52, lineHeight: 1 }}>
          {rank}
        </MetalText>
      </div>
    </div>
  );
};

/** Laurel wreath in the medal's metal, drawn around a rank badge. */
const Laurel = ({ rank, size }: { rank: Rank; size: number }) => {
  const id = `laurel${rank}`;
  const c = size / 2;
  const R = size * 0.4;
  const leaves: { x: number; y: number; a: number; side: number }[] = [];
  const n = 8;
  for (const side of [-1, 1]) {
    for (let i = 0; i < n; i++) {
      // from the bottom (90deg) up to 30deg short of the top, on each side
      const t = 90 + side * (18 + (i * (180 - 18 - 48)) / (n - 1));
      const r = (t * Math.PI) / 180;
      leaves.push({ x: c + R * Math.cos(r), y: c + R * Math.sin(r), a: t + side * 70, side });
    }
  }
  const stops = { 1: ["#fff3b8", "#d4a12a", "#7a560c"], 2: ["#ffffff", "#a9b2bf", "#4f5562"], 3: ["#ffd2a8", "#b0682e", "#4a2610"] }[rank];
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ filter: `drop-shadow(0 0 8px rgba(${METAL[rank].glow},.55))` }}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={stops[0]} />
          <stop offset=".5" stopColor={stops[1]} />
          <stop offset="1" stopColor={stops[2]} />
        </linearGradient>
      </defs>
      {[-1, 1].map((side) => (
        <path
          key={side}
          d={`M ${c} ${c + R * 1.02} A ${R} ${R} 0 0 ${side === 1 ? 0 : 1} ${c + side * R * Math.cos((42 * Math.PI) / 180)} ${c - R * Math.sin((42 * Math.PI) / 180)}`}
          stroke={`url(#${id})`}
          strokeWidth={size * 0.018}
          fill="none"
        />
      ))}
      {leaves.map((l, i) => (
        <ellipse key={i} cx={l.x} cy={l.y} rx={size * 0.075} ry={size * 0.03} transform={`rotate(${l.a} ${l.x} ${l.y})`} fill={`url(#${id})`} stroke="rgba(0,0,0,.35)" strokeWidth={0.6} />
      ))}
    </svg>
  );
};

/** Metal L-brackets on the four corners of a medal card. */
const Corners = ({ rank, w, h, frame }: { rank: Rank; w: number; h: number; frame: number }) => {
  const L = rank === 1 ? 58 : 44;
  const t = rank === 1 ? 7 : 5;
  const o = -11;
  const p = sweep(frame, (rank - 1) * 10) * 170 - 35;
  const bg = `linear-gradient(115deg, transparent ${p - 20}%, rgba(255,255,255,.9) ${p}%, transparent ${p + 20}%), ${METAL[rank].frame}`;
  const corner = (key: string, style: React.CSSProperties, rot: number) => (
    <div key={key} style={{ position: "absolute", width: L, height: L, ...style, transform: `rotate(${rot}deg)`, filter: `drop-shadow(0 0 6px rgba(${METAL[rank].glow},.6))` }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: L, height: t, background: bg, borderRadius: t }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: t, height: L, background: bg, borderRadius: t }} />
      <div style={{ position: "absolute", left: t + 5, top: t + 5, width: t * 1.4, height: t * 1.4, background: bg, transform: "rotate(45deg)" }} />
    </div>
  );
  return (
    <>
      {corner("tl", { left: o, top: o }, 0)}
      {corner("tr", { left: w - L - o, top: o }, 90)}
      {corner("br", { left: w - L - o, top: h - L - o }, 180)}
      {corner("bl", { left: o, top: h - L - o }, 270)}
    </>
  );
};

/** Falling gold / silver / bronze confetti behind the podium (moves in the video). */
export const Confetti = ({ W, top, bottom, frame, cycle = LOOP * 2 }: { W: number; top: number; bottom: number; frame: number; /** Frames until the video repeats. */ cycle?: number }) => {
  const rnd = (i: number, k: number) => {
    const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  const span = bottom - top;
  return (
    <>
      {Array.from({ length: 46 }).map((_, i) => {
        const rank = ((i % 3) + 1) as Rank;
        const x = rnd(i, 1) * W;
        const speed = 1 + (i % 2); // whole numbers so the 8s video loops without a jump
        const y = top + ((rnd(i, 3) * span + (frame * speed * span) / cycle) % span);
        const sz = 7 + rnd(i, 4) * 10;
        const spin = rnd(i, 5) * 360 + frame * (cycle === 360 ? Math.round(rnd(i, 6) * 6 - 3) : rnd(i, 6) * 6 - 3); // whole degrees close the 12 s loop
        const diamond = i % 4 === 0;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: diamond ? sz : sz * 0.45,
              height: sz,
              background: METAL[rank].frame,
              transform: `rotate(${spin}deg) ${diamond ? "scaleY(1.4)" : ""}`,
              opacity: 0.35 + rnd(i, 7) * 0.5,
              boxShadow: `0 0 6px rgba(${METAL[rank].glow},.5)`,
              borderRadius: diamond ? 1 : 2,
            }}
          />
        );
      })}
    </>
  );
};

/** Light rays fanning out behind #1. */
export const Rays = ({ cx, cy, frame, step = 12 }: { cx: number; cy: number; frame: number; /** Degrees per LOOP; 10 closes the 12 s loop. */ step?: number }) => (
  <div
    style={{
      position: "absolute",
      left: cx - 900,
      top: cy - 900,
      width: 1800,
      height: 1800,
      transform: `rotate(${(frame / LOOP) * step}deg)`,
      background: `repeating-conic-gradient(from 0deg at 50% 50%, rgba(255,226,140,.10) 0deg 5deg, transparent 5deg 15deg)`,
      WebkitMaskImage: "radial-gradient(circle at 50% 50%, #000 0%, rgba(0,0,0,.6) 22%, transparent 48%)",
      maskImage: "radial-gradient(circle at 50% 50%, #000 0%, rgba(0,0,0,.6) 22%, transparent 48%)",
    }}
  />
);

const MedalCard = ({ e, rank, w, h, frame }: { e: Entry; rank: Rank; w: number; h: number; frame: number }) => {
  const s = w / 300;
  const photoH = h * 0.66;
  const m = METAL[rank];
  const p = sweep(frame, (rank - 1) * 10) * 170 - 35;
  const pulse = 0.5 + 0.5 * Math.sin((frame / LOOP) * Math.PI * 2 + rank);
  const border = rank === 1 ? 7 : 5;
  return (
    <div style={{ position: "relative", width: w, height: h }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 20 * s,
          padding: border,
          background: `linear-gradient(115deg, transparent ${p - 10}%, rgba(255,255,255,.95) ${p}%, transparent ${p + 10}%), ${m.frame}`,
          boxShadow: `0 0 ${(rank === 1 ? 60 : 38) + pulse * 24}px rgba(${m.glow},${(rank === 1 ? 0.45 : 0.3) + pulse * 0.15}), 0 16px 36px rgba(0,0,0,.75)`,
        }}
      >
        <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 20 * s - border, overflow: "hidden", background: "#000" }}>
          <Spotlight strength={rank === 1 ? 0.6 : 0.45} />
          <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 80% 40% at 50% 100%, rgba(${m.glow},.22), transparent 70%)` }} />
          <div style={{ position: "absolute", inset: 0, overflow: "hidden", filter: "drop-shadow(-2px 0 5px rgba(150,190,255,.3)) drop-shadow(3px 0 8px rgba(255,214,170,.15))" }}>
            <FacePhoto b={e.b} head={w * 0.19 * Math.min(1.25, Math.max(1, h / w / 1.6))} eyeY={photoH * 0.36} cx={w / 2 - 4} />
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: h * 0.52, background: "linear-gradient(180deg, transparent 0%, rgba(0,0,0,.8) 30%, #000 60%)" }} />
          {/* light sweep over the card */}
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(115deg, transparent ${p - 12}%, rgba(${m.glow},.10) ${p - 5}%, rgba(255,255,255,.26) ${p}%, rgba(${m.glow},.10) ${p + 5}%, transparent ${p + 12}%)`, mixBlendMode: "screen" }} />
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 20 * s, textAlign: "center", color: "#fff" }}>
            <div
              style={{
                display: "inline-block",
                padding: `${4 * s}px ${14 * s}px`,
                background: rank === 1 ? BRAND : "rgba(255,255,255,.08)",
                border: rank === 1 ? "none" : `1px solid rgba(${m.glow},.6)`,
                fontFamily: LABEL,
                fontWeight: 700,
                fontSize: 16 * s,
                letterSpacing: 3 * s,
                transform: "skewX(-10deg)",
                borderRadius: 3,
                marginBottom: 8 * s,
              }}
            >
              {rank === 1 ? "TOP BUILDER" : `${m.name} · #${rank}`}
            </div>
            <div style={{ fontFamily: DISPLAY, fontSize: (rank === 1 ? 68 : 58) * s, lineHeight: 1, letterSpacing: 0.5, textShadow: "0 4px 16px rgba(0,0,0,.7)" }}>{e.b.first.toUpperCase()}</div>
            <div style={{ fontFamily: LABEL, fontWeight: 700, fontSize: 19 * s, letterSpacing: 4 * s, color: "#dfe6ff", margin: `${4 * s}px 0 ${10 * s}px` }}>{e.b.last.toUpperCase()}</div>
            <Stars n={e.n} size={(rank === 1 ? 30 : 26) * s} />
            <div style={{ fontFamily: LABEL, fontWeight: 700, fontSize: 18 * s, letterSpacing: 3 * s, marginTop: 8 * s }}>
              <MetalText rank={rank}>{e.n} DIRECTS</MetalText>
            </div>
          </div>
        </div>
      </div>
      <Corners rank={rank} w={w} h={h} frame={frame} />
      <div style={{ position: "absolute", left: "50%", top: -(rank === 1 ? 48 : 38) + (rank === 1 ? 48 : 38) - (rank === 1 ? 92 : 72), transform: "translateX(-50%)" }}>
        <Laurel rank={rank} size={rank === 1 ? 184 : 144} />
      </div>
      <div style={{ position: "absolute", left: "50%", top: -(rank === 1 ? 48 : 38), transform: "translateX(-50%)" }}>
        <MedalBadge rank={rank} size={rank === 1 ? 96 : 76} frame={frame} />
      </div>
    </div>
  );
};

/** `months` ranks several months together (all-time board); `title` replaces the month name, `footer` the bottom line. */
export const LeaderboardTall = ({
  month,
  still = false,
  months,
  title,
  footer,
  epic = false,
}: {
  month: string;
  still?: boolean;
  months?: string[];
  title?: string;
  footer?: string;
  /** 12 s version cut to the epic theme, like the December and Year posters: cards are dealt again and #1 lands on the big hit. */
  epic?: boolean;
}) => {
  const { enter, shine, count } = useLive(epic);
  const f = useCurrentFrame();
  const frame = still ? Math.round(LOOP * 0.33) : f;
  const { width: W, height: H } = useVideoConfig();
  const P = 56;
  const inner = W - P * 2;
  const all = rankingFor(months ?? [month]);
  const top3 = all.slice(0, 3);
  const next3 = all.slice(3, 6);
  const others = all.slice(6);
  const mon = title ?? monthName(`${month}-01`);
  const totalDirects = all.reduce((t, x) => t + x.n, 0);

  const footerH = 66;
  // podium
  const gap = 16;
  const w1 = 468;
  const w2 = (inner - w1 - gap * 2) / 2;
  const podBottom = 970;
  const h1 = 700;
  const h2 = 600;
  const h3 = 545;
  // rising
  const risingLabel = podBottom + 28;
  const risingTop = risingLabel + 46;
  const cardGap = 18;
  const cardW = (inner - cardGap * 2) / 3;
  const cardH = 280;
  // list
  const listLabel = risingTop + cardH + 22;
  const listTop = listLabel + 46;
  // 6 per row; more columns (smaller cards) only when the rows would not fit.
  const chipGap = 12;
  const listAvail = H - footerH - 24 - listTop;
  let cols = 6;
  const sizeFor = (c: number) => {
    const w = (inner - chipGap * (c - 1)) / c;
    const h = Math.min(212, w * 1.55);
    const r = Math.ceil((others.length + 1) / c);
    return { w, h, r, fits: r * h + (r - 1) * 12 <= listAvail };
  };
  while (!sizeFor(cols).fits && cols < 10) cols++;
  const { w: chipW, h: chipH, r: rows } = sizeFor(cols);
  const rowStep = Math.min(chipH + 12, (H - footerH - 24 - listTop - chipH) / Math.max(1, rows - 1));

  const x1 = P + w2 + gap;
  return (
    <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
      <style>{fontFaces}</style>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 70% 34% at 50% 30%, rgba(41,98,255,.45), transparent 70%),
                       radial-gradient(ellipse 50% 18% at 50% 52%, rgba(246,200,69,.10), transparent 70%),
                       radial-gradient(ellipse 60% 30% at 50% 85%, rgba(13,54,217,.16), transparent 70%),
                       linear-gradient(180deg, #050b24 0%, ${INK} 60%, #000 100%)`,
        }}
      />

      {/* header */}
      <div style={{ position: "absolute", top: 40, left: P, right: P }}>
        <Img src={staticFile("logo.png")} style={{ position: "absolute", right: 0, top: 0, width: 140 }} />
        <div style={{ fontFamily: LABEL, fontWeight: 700, fontSize: 30, letterSpacing: 12, color: "#9db4ff" }}>ELITE BUILDERS</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 92, lineHeight: 1, color: "#fff", letterSpacing: 2, marginTop: 4, textShadow: "0 0 40px rgba(41,98,255,.55)" }}>
          <GoldText>{mon}</GoldText> LEADERBOARD
        </div>
        <div style={{ fontFamily: LABEL, fontWeight: 600, fontSize: 22, letterSpacing: 4, color: "#9db4ff", marginTop: 12, display: "flex", alignItems: "center", gap: 10 }}>
          <Stars n={1} size={20} />= 1 DIRECT ·<Crown size={25} k={7} />= {CROWN_EVERY} DIRECTS · {count(all.length)} BUILDERS · {count(totalDirects)} DIRECTS
        </div>
      </div>

      <Rays cx={x1 + w1 / 2} cy={podBottom - h1 + 40} frame={frame} step={epic ? 10 : 12} />
      <Confetti W={W} top={230} bottom={podBottom + 20} frame={frame} cycle={epic ? MONTH_LIVE_FRAMES : undefined} />
      {/* podium */}
      {top3[1] && (
        <div style={{ position: "absolute", left: P, top: podBottom - h2, ...enter(15, 90) }}>
          <MedalCard e={top3[1]} rank={2} w={w2} h={h2} frame={frame} />
        </div>
      )}
      {top3[2] && (
        <div style={{ position: "absolute", left: x1 + w1 + gap, top: podBottom - h3, ...enter(26, 90) }}>
          <MedalCard e={top3[2]} rank={3} w={w2} h={h3} frame={frame} />
        </div>
      )}
      {top3[0] && (
        <div style={{ position: "absolute", left: x1, top: podBottom - h1, ...enter(4, 0, 1.22) }}>
          <MedalCard e={top3[0]} rank={1} w={w1} h={h1} frame={frame} />
        </div>
      )}
      {/* sparkles around #1 */}
      <Sparkle x={x1 + 30} y={podBottom - h1 + 20} size={34} phase={0} frame={frame} />
      <Sparkle x={x1 + w1 - 24} y={podBottom - h1 + 70} size={26} phase={0.35} frame={frame} />
      <Sparkle x={x1 + w1 / 2 + 92} y={podBottom - h1 - 34} size={22} phase={0.7} frame={frame} />
      <Sparkle x={x1 + 12} y={podBottom - h1 / 2} size={20} phase={0.55} frame={frame} />
      <Sparkle x={x1 + w1 - 8} y={podBottom - 220} size={24} phase={0.15} frame={frame} />

      {/* rising */}
      {next3.length > 0 && (
        <Label left={P} top={risingLabel} width={inner}>
          RISING ELITES · <Stars n={next3[0].n} size={22} />
        </Label>
      )}
      {next3.map((e, i) => (
        <div key={e.b.id} style={{ position: "absolute", left: P + i * (cardW + cardGap), top: risingTop, ...enter(40 + i * 8) }}>
          <RisingCard e={e} w={cardW} h={cardH} />
          {epic && <FrameShine p={shine(170 + i * 7)} r={12} />}
        </div>
      ))}

      {/* everyone else */}
      <Label left={P} top={listLabel} width={inner}>
        {title ? <>ALSO ELITE · <GoldText>{mon}</GoldText></> : <>ALSO ELITE IN <GoldText>{mon}</GoldText></>}
      </Label>
      {Array.from({ length: others.length + 1 }).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: P + (i % cols) * (chipW + chipGap), top: listTop + Math.floor(i / cols) * rowStep, ...enter(64 + i * 5.625) }}>
          {epic && i < others.length && <div style={{ position: "absolute", inset: 0, zIndex: 1 }}><FrameShine p={shine(196 + i * 6)} r={10} /></div>}
          {i < others.length ? <RisingCard e={others[i]} w={chipW} h={chipH} /> : <OpenSlot w={chipW} h={chipH} />}
        </div>
      ))}

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: footerH,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
          fontFamily: LABEL,
          fontWeight: 700,
          fontSize: 27,
          letterSpacing: 4,
          color: "#fff",
          borderTop: "1px solid rgba(246,200,69,.35)",
          background: "linear-gradient(180deg, rgba(13,54,217,.28), rgba(1,3,9,.95))",
        }}
      >
        REFER A PARTNER · <GoldText>{footer ?? "DECEMBER'S LEADERBOARD COULD BE YOU"}</GoldText>
      </div>
      <Grain opacity={0.06} />
    </AbsoluteFill>
  );
};
