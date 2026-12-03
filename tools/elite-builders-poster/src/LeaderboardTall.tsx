import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { monthName, monthRanking } from "./roster";
import { BRAND, CROWN_EVERY, Crown, DISPLAY, GoldText, Grain, INK, LABEL, Stars, fontFaces } from "./Poster";
import { Entry, FacePhoto, Label, NameChip, OpenChip, RisingCard, Spotlight } from "./LeaderboardPoster";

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
      <div style={{ position: "absolute", left: "50%", top: -(rank === 1 ? 48 : 38), transform: "translateX(-50%)" }}>
        <MedalBadge rank={rank} size={rank === 1 ? 96 : 76} frame={frame} />
      </div>
    </div>
  );
};

export const LeaderboardTall = ({ month, still = false }: { month: string; still?: boolean }) => {
  const f = useCurrentFrame();
  const frame = still ? Math.round(LOOP * 0.33) : f;
  const { width: W, height: H } = useVideoConfig();
  const P = 56;
  const inner = W - P * 2;
  const all = monthRanking(month);
  const top3 = all.slice(0, 3);
  const next3 = all.slice(3, 6);
  const others = all.slice(6);
  const mon = monthName(`${month}-01`);
  const totalDirects = all.reduce((t, x) => t + x.n, 0);

  const footerH = 66;
  // podium
  const gap = 16;
  const w1 = 468;
  const w2 = (inner - w1 - gap * 2) / 2;
  const podBottom = 1080;
  const h1 = 760;
  const h2 = 650;
  const h3 = 590;
  // rising
  const risingLabel = podBottom + 30;
  const risingTop = risingLabel + 46;
  const cardGap = 18;
  const cardW = (inner - cardGap * 2) / 3;
  const cardH = 340;
  // list
  const listLabel = risingTop + cardH + 26;
  const listTop = listLabel + 46;
  const cols = 3;
  const chipGap = 14;
  const chipW = (inner - chipGap * (cols - 1)) / cols;
  const chipH = 60;
  const rows = Math.ceil((others.length + 1) / cols);
  const rowStep = Math.min(74, (H - footerH - 24 - listTop - chipH) / Math.max(1, rows - 1));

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
          <Stars n={1} size={20} />= 1 DIRECT ·<Crown size={25} k={7} />= {CROWN_EVERY} DIRECTS · {all.length} BUILDERS · {totalDirects} DIRECTS
        </div>
      </div>

      {/* podium */}
      {top3[1] && (
        <div style={{ position: "absolute", left: P, top: podBottom - h2 }}>
          <MedalCard e={top3[1]} rank={2} w={w2} h={h2} frame={frame} />
        </div>
      )}
      {top3[2] && (
        <div style={{ position: "absolute", left: x1 + w1 + gap, top: podBottom - h3 }}>
          <MedalCard e={top3[2]} rank={3} w={w2} h={h3} frame={frame} />
        </div>
      )}
      {top3[0] && (
        <div style={{ position: "absolute", left: x1, top: podBottom - h1 }}>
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
        <div key={e.b.id} style={{ position: "absolute", left: P + i * (cardW + cardGap), top: risingTop }}>
          <RisingCard e={e} w={cardW} h={cardH} />
        </div>
      ))}

      {/* everyone else */}
      <Label left={P} top={listLabel} width={inner}>
        ALSO ELITE IN <GoldText>{mon}</GoldText>
      </Label>
      {Array.from({ length: others.length + 1 }).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: P + (i % cols) * (chipW + chipGap), top: listTop + Math.floor(i / cols) * rowStep }}>
          {i < others.length ? <NameChip e={others[i]} w={chipW} h={chipH} /> : <OpenChip w={chipW} h={chipH} />}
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
        REFER A PARTNER · <GoldText>DECEMBER&apos;S LEADERBOARD COULD BE YOU</GoldText>
      </div>
      <Grain opacity={0.06} />
    </AbsoluteFill>
  );
};
