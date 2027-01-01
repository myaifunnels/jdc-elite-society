import { AbsoluteFill, Img, staticFile } from "remotion";
import { Drifts, LightString, Snow } from "./Christmas";
import { FrameShine, GLOW_LOOP, LeaderGlow, useLive } from "./live";
import { Crown, DISPLAY, EASED, Grain, INK, Initials, LABEL, OpenSlot, Stars, fontFaces } from "./Poster";
import { Builder, Metal, YearSpec, rankingFor } from "./roster";

const W = 1280;
const H = 1920;
const PAD = 34;
const IN = W - PAD * 2;
const SERIF = "'Masthead', 'Bodoni MT', Didot, serif";
const serifFaces = `
@font-face { font-family: 'Masthead'; font-weight: 900; src: url('${staticFile("fonts/bodoni-moda-latin-900-normal.woff2")}') format('woff2'); }
@font-face { font-family: 'Masthead'; font-weight: 700; font-style: italic; src: url('${staticFile("fonts/bodoni-moda-latin-700-italic.woff2")}') format('woff2'); }
`;

type Look = { frame: string; text: string; rgb: string; light: string };
const METALS: Record<Metal | "cobalt" | "line", Look> = {
  gold: {
    frame: "linear-gradient(150deg, #fff6cf 0%, #f6c845 18%, #9a6b06 36%, #ffe89a 52%, #c8931a 68%, #6d4a04 84%, #f9d768 100%)",
    text: "linear-gradient(180deg, #fff7d6 0%, #f9d768 40%, #c18a12 72%, #ffe89a 100%)",
    rgb: "246,200,69",
    light: "rgba(246,190,50,.42)",
  },
  silver: {
    frame: "linear-gradient(150deg, #ffffff 0%, #c9d2de 18%, #6d7886 36%, #f3f7fc 52%, #98a4b3 68%, #4d5662 84%, #e3e9f1 100%)",
    text: "linear-gradient(180deg, #ffffff 0%, #d5dce6 42%, #8793a3 72%, #f3f7fc 100%)",
    rgb: "205,216,230",
    light: "rgba(190,206,228,.34)",
  },
  bronze: {
    frame: "linear-gradient(150deg, #ffe0c2 0%, #d98a4e 18%, #7a3f17 36%, #f7b98a 52%, #b5652d 68%, #54290c 84%, #eba570 100%)",
    text: "linear-gradient(180deg, #ffe6cf 0%, #e79a60 42%, #a4541f 72%, #f7b98a 100%)",
    rgb: "226,140,80",
    light: "rgba(214,120,58,.40)",
  },
  cobalt: {
    frame: "linear-gradient(150deg, #cfe0ff 0%, #2962ff 22%, #0a226e 45%, #86a9ff 60%, #0d36d9 80%, #6f97ff 100%)",
    text: "linear-gradient(180deg, #fff, #b9ccff)",
    rgb: "90,135,255",
    light: "rgba(41,98,255,.42)",
  },
  line: { frame: "linear-gradient(160deg, #fff0b0, #b8860b 40%, #5a4108 60%, #f6c845)", text: "#fff", rgb: "246,200,69", light: "rgba(41,98,255,.20)" },
};
const metalText = (g: string): React.CSSProperties => ({ background: g, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" });

/** Cutout placed by its face: `m` px from eyes to chin, eyes at (`x`, `y`). Same `m` for everyone in a level = same scale. */
const Person = ({ b, m, x, y, initials }: { b: Builder; m: number; x: number; y: number; initials: number }) => {
  if (!b.photo || !b.face) return <Initials b={b} size={initials} />;
  const w = m / (b.face.chin - b.face.eye);
  return <Img src={staticFile(b.photo)} style={{ position: "absolute", width: w, left: x - b.face.cx * w, top: y - b.face.eye * w, maskImage: EASED(`100% - ${m * 0.9}px`, "100%") }} />;
};

/** Metal frame round a dark studio backdrop lit in the metal's colour. */
const Frame = ({ w, h, r, t, look, children }: { w: number; h: number; r: number; t: number; look: Look; children: React.ReactNode }) => (
  <div style={{ position: "relative", width: w, height: h, borderRadius: r, padding: t, boxSizing: "border-box", background: look.frame, boxShadow: "0 14px 34px rgba(0,0,0,.6)" }}>
    <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: r - t, overflow: "hidden", background: "#04060d", boxShadow: "inset 0 0 0 1.5px rgba(0,0,0,.55)" }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 78% 58% at 50% 30%, ${look.light}, transparent 72%), linear-gradient(180deg, #0b1230 0%, #05070f 60%, #000 100%)` }} />
      {children}
    </div>
  </div>
);

const FIRST = { w: 440, h: 566 };
const SIDE = { w: 366, h: 494 };

const Podium = ({ b, n, rank, metal, w, h }: { b: Builder; n: number; rank: number; metal: Metal; w: number; h: number }) => {
  const look = METALS[metal];
  const one = rank === 1;
  const k = w / 366;
  const nameSize = Math.min(82 * k, (w - 40) / (0.47 * b.first.length));
  const textTop = h - 202 * k;
  return (
    <Frame w={w} h={h} r={16} t={one ? 9 : 7} look={look}>
      {/* the rank, set like a cover number behind the shoulder */}
      <div style={{ position: "absolute", left: 16 * k, top: 4 * k, fontFamily: SERIF, fontWeight: 900, fontSize: 118 * k, lineHeight: 1, ...metalText(look.text) }}>{rank}</div>
      <div style={{ position: "absolute", inset: 0, maskImage: EASED(`${textTop - 20 * k}px`, `${textTop + 92 * k}px`) }}>
        <Person b={b} m={62 * k} x={w / 2 + 6 * k} y={h * 0.32} initials={120} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: h * 0.4, background: "linear-gradient(180deg, transparent, rgba(0,0,0,.5) 40%, #000 90%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: textTop, textAlign: "center" }}>
        <div style={{ fontFamily: DISPLAY, fontSize: nameSize, lineHeight: 1.06, letterSpacing: 1, filter: "drop-shadow(0 4px 10px rgba(0,0,0,.8))" }}>
          <span style={metalText(look.text)}>{b.first.toUpperCase()}</span>
        </div>
        <div style={{ fontFamily: LABEL, fontWeight: 700, fontSize: 22 * k, letterSpacing: 7 * k, color: "#fff", marginTop: 2 * k, marginRight: -7 * k }}>{b.last.toUpperCase()}</div>
        <div style={{ margin: `${10 * k}px auto ${9 * k}px`, width: w * 0.56, height: 1.5, background: look.frame }} />
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 12 * k }}>
          <Stars n={n} size={24 * k} />
          <span style={{ fontFamily: LABEL, fontWeight: 700, fontSize: 19 * k, letterSpacing: 3 * k, color: "#e9eefc" }}>{n} DIRECTS</span>
        </div>
      </div>
    </Frame>
  );
};

/** 3-star builders: wide card, portrait left, name right. */
const WideCard = ({ b, n, w, h }: { b: Builder; n: number; w: number; h: number }) => (
  <Frame w={w} h={h} r={12} t={4} look={METALS.cobalt}>
    <div style={{ position: "absolute", inset: 0, maskImage: "linear-gradient(90deg, #000 38%, rgba(0,0,0,.35) 47%, transparent 56%)" }}>
      <Person b={b} m={38} x={92} y={h * 0.41} initials={60} />
    </div>
    <div style={{ position: "absolute", left: 186, right: 10, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center", color: "#fff" }}>
      <div style={{ fontFamily: DISPLAY, fontSize: Math.min(50, 176 / (0.47 * b.first.length)), lineHeight: 1.12, letterSpacing: 0.5 }}>{b.first.toUpperCase()}</div>
      <div style={{ fontFamily: LABEL, fontWeight: 700, fontSize: 19, letterSpacing: 4, color: "#c9d6ff", marginTop: 2 }}>{b.last.toUpperCase()}</div>
      <div style={{ display: "flex", marginTop: 12 }}><Stars n={n} size={27} /></div>
    </div>
  </Frame>
);

/** 2-star and 1-star builders. */
const SmallCard = ({ b, n, w, h, t, look, m, eye }: { b: Builder; n: number; w: number; h: number; t: number; look: Look; m: number; eye: number }) => {
  const s = w > 200 ? 1.14 : 0.8;
  const top = h - t * 2 - 76 * s;
  return (
    <Frame w={w} h={h} r={9} t={t} look={look}>
      <div style={{ position: "absolute", inset: 0, maskImage: EASED(`${top - 14 * s}px`, `${top + 36 * s}px`) }}>
        <Person b={b} m={m} x={w / 2 - t} y={eye} initials={w > 200 ? 60 : 44} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center", color: "#fff", textShadow: "0 2px 9px rgba(0,0,0,.95)" }}>
        <div style={{ fontFamily: DISPLAY, fontSize: Math.min(32 * s, (w - 14) / (0.47 * b.first.length)), lineHeight: `${35 * s}px`, letterSpacing: 0.5, whiteSpace: "nowrap" }}>{b.first.toUpperCase()}</div>
        <div style={{ fontFamily: LABEL, fontWeight: 700, fontSize: Math.min(14 * s, (w - 12) / (0.62 * b.last.length)), lineHeight: `${15 * s}px`, letterSpacing: 1.2 * s, color: "#dfe6ff", whiteSpace: "nowrap" }}>{b.last.toUpperCase()}</div>
        <div style={{ marginTop: 5 * s }}><Stars n={n} size={15 * s} /></div>
      </div>
    </Frame>
  );
};

/** Magazine section line: serif italic title between hairlines. */
const Level = ({ top, tag, title, wipe }: { top: number; tag: string; title: string; wipe: number }) => {
  const rule = (o: string) => <div style={{ flex: 1, height: 1.5, background: "linear-gradient(90deg, #b8860b, #fff0b0, #b8860b)", opacity: 0.75, transform: `scaleX(${wipe})`, transformOrigin: o }} />;
  return (
    <div style={{ position: "absolute", left: PAD, width: IN, top, height: 34, display: "flex", alignItems: "center", gap: 18, whiteSpace: "nowrap" }}>
      {rule("right")}
      <span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 700, fontSize: 31, ...metalText(METALS.gold.text) }}>{tag}</span>
      <span style={{ fontFamily: LABEL, fontWeight: 700, fontSize: 21, letterSpacing: 6, color: "#fff" }}>{title}</span>
      {rule("left")}
    </div>
  );
};

/** Elite Builders of the Year: magazine cover with reward levels. */
export const YearPoster = ({ spec, live = false }: { spec: YearSpec; live?: boolean }) => {
  const { f, enter, shine, count, pulse, wipe } = useLive(live);
  const all = rankingFor(spec.months);
  const total = all.reduce((a, x) => a + x.n, 0);
  const top3 = all.slice(0, 3);
  const others = all.slice(3);
  // within a level: alphabetical, so nobody in a tie looks ranked above the others
  const level = (ok: (n: number) => boolean) => others.filter((x) => ok(x.n)).sort((a, b) => a.b.first.localeCompare(b.b.first));
  const three = level((n) => n >= 3);
  const two = level((n) => n === 2);
  const one = level((n) => n === 1);

  const podBottom = 944;
  const gap = 20;
  const wideY = podBottom + 12;
  const wideW = (IN - gap * (three.length - 1)) / three.length;
  const wideH = 166;
  const twoY = wideY + 42 + wideH + 10;
  const twoGap = 14;
  const twoW = (IN - twoGap * (two.length - 1)) / two.length;
  const twoH = 238;
  const oneY = twoY + 42 + twoH + 10;
  const cols = 9;
  const oneW = (IN - 12 * (cols - 1)) / cols;
  const oneH = 168;
  // left to right: #2, #1, #3
  const podium = [
    { i: 1, x: (W - FIRST.w) / 2 - gap - SIDE.w, ...SIDE },
    { i: 0, x: (W - FIRST.w) / 2, ...FIRST },
    { i: 2, x: (W + FIRST.w) / 2 + gap, ...SIDE },
  ];
  const at3 = (i: number) => 49 + i * 11.25;
  const at2 = (i: number) => 83 + i * 5.625;
  const at1 = (i: number) => 111 + i * 2.8125;

  return (
    <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
      <style>{fontFaces + serifFaces}</style>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 60% 26% at 50% 34%, rgba(246,190,50,.20), transparent 70%), radial-gradient(ellipse 95% 38% at 50% 4%, rgba(41,98,255,.46), transparent 72%), linear-gradient(180deg, #071036 0%, #03061a 45%, ${INK} 72%, #000 100%)` }} />
      <Snow w={W} h={H} n={170} seed={3} opacity={0.55} frame={live ? f + 1 : 0} loop={live ? 360 : 0} />
      <LightString w={W} y={2} swags={4} sag={14} colors={["#ffd978", "#fff1c4", "#f6b845"]} frame={live ? f : undefined} />

      {/* masthead */}
      <div style={{ position: "absolute", left: PAD, right: PAD, top: 50, height: 56, display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: LABEL, fontWeight: 700, fontSize: 19, letterSpacing: 5, color: "#c9d6ff" }}>
        <span style={{ width: 460 }}>YEAR-END SPECIAL EDITION</span>
        <Img src={staticFile("logo.png")} style={{ height: 80, marginTop: -2 }} />
        <span style={{ width: 460, textAlign: "right" }}>OCTOBER TO DECEMBER</span>
      </div>
      <svg width={IN} height={170} style={{ position: "absolute", left: PAD, top: 128, overflow: "visible", filter: "drop-shadow(0 6px 22px rgba(41,98,255,.55))" }}>
        <defs>
          <linearGradient id="mast" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset=".55" stopColor="#f1f5ff" />
            <stop offset="1" stopColor="#9fb4e6" />
          </linearGradient>
        </defs>
        <text x={IN / 2} y={134} textAnchor="middle" textLength={IN - 4} lengthAdjust="spacingAndGlyphs" fontFamily="Masthead" fontWeight={900} fontSize={166} fill="url(#mast)">ELITE BUILDERS</text>
      </svg>
      <div style={{ position: "absolute", left: PAD, width: IN, top: 268, height: 86, display: "flex", alignItems: "center", justifyContent: "center", gap: 24, whiteSpace: "nowrap" }}>
        <div style={{ flex: 1, height: 2, background: "linear-gradient(90deg, transparent, #f6c845)", transform: `scaleX(${wipe})`, transformOrigin: "right" }} />
        <span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 700, fontSize: 72, lineHeight: "86px", paddingBottom: 6, ...metalText(METALS.gold.text) }}>of the Year</span>
        <span style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 88, lineHeight: "86px", ...metalText(METALS.gold.text) }}>{spec.year}</span>
        <div style={{ flex: 1, height: 2, background: "linear-gradient(90deg, #f6c845, transparent)", transform: `scaleX(${wipe})`, transformOrigin: "left" }} />
      </div>

      {/* cover facts either side of the winner */}
      {([["left", count(all.length), "ELITE BUILDERS"], ["right", count(total), "TOTAL DIRECTS"]] as const).map(([side, n, label]) => (
        <div key={side} style={{ position: "absolute", top: 366, [side]: PAD, width: SIDE.w + 10, display: "flex", alignItems: "center", justifyContent: "center", gap: 12, color: "#fff" }}>
          <span style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 58, lineHeight: 1, minWidth: 70, textAlign: "center" }}>{n}</span>
          <span style={{ fontFamily: LABEL, fontWeight: 700, fontSize: 21, letterSpacing: 4, color: "#c9d6ff" }}>{label}</span>
        </div>
      ))}

      {/* top 3 */}
      {podium.map((p) => {
        const x = top3[p.i];
        const metal = spec.metals[p.i];
        const at = 4 + p.i * 11.25;
        return (
          <div key={x.b.id} style={{ position: "absolute", left: p.x, top: podBottom - p.h, width: p.w, height: p.h, zIndex: p.i === 0 ? 2 : 1, ...enter(at, p.i === 0 ? 0 : 70, p.i === 0 ? 1.28 : 0.86) }}>
            <Podium b={x.b} n={x.n} rank={p.i + 1} metal={metal} w={p.w} h={p.h} />
            {live && <LeaderGlow f={f - 51 - p.i * (GLOW_LOOP / 3)} r={16} rgb={METALS[metal].rgb} />}
            {p.i === 0 && (
              <div style={{ position: "absolute", left: 0, right: 0, top: -31, display: "flex", justifyContent: "center", transform: `scale(${pulse})` }}><Crown size={54} k={7} /></div>
            )}
          </div>
        );
      })}

      {/* reward levels */}
      <Level top={wideY} tag="Top 4" title="3-STAR ELITE BUILDERS" wipe={wipe} />
      {three.map((x, i) => (
        <div key={x.b.id} style={{ position: "absolute", left: PAD + i * (wideW + gap), top: wideY + 42, width: wideW, height: wideH, ...enter(at3(i)) }}>
          <WideCard b={x.b} n={x.n} w={wideW} h={wideH} />
          <FrameShine p={shine(196 + i * 9)} r={12} />
          <FrameShine p={shine(286 + i * 9)} r={12} />
        </div>
      ))}
      <Level top={twoY} tag="Top 5" title="2-STAR ELITE BUILDERS" wipe={wipe} />
      {two.map((x, i) => (
        <div key={x.b.id} style={{ position: "absolute", left: PAD + i * (twoW + twoGap), top: twoY + 42, width: twoW, height: twoH, ...enter(at2(i)) }}>
          <SmallCard b={x.b} n={x.n} w={twoW} h={twoH} t={4} look={{ ...METALS.gold, light: "rgba(41,98,255,.40)" }} m={37} eye={72} />
          <FrameShine p={shine(222 + i * 7)} r={9} />
        </div>
      ))}
      <Level top={oneY} tag="Rising Elites" title="1-STAR ELITE BUILDERS" wipe={wipe} />
      {[...one, null].map((x, i) => (
        <div key={x?.b.id ?? "open"} style={{ position: "absolute", left: PAD + (i % cols) * (oneW + 12), top: oneY + 42 + Math.floor(i / cols) * (oneH + 10), width: oneW, height: oneH, ...enter(at1(i)) }}>
          {x ? <SmallCard b={x.b} n={x.n} w={oneW} h={oneH} t={2} look={METALS.line} m={28} eye={52} /> : <OpenSlot w={oneW} h={oneH} />}
          {x && <FrameShine p={shine(240 + i * 3)} r={9} />}
        </div>
      ))}

      <Drifts w={W} h={64} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 10, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, fontFamily: LABEL, fontWeight: 700, fontSize: 19, letterSpacing: 5, color: "#fff" }}>
        JDC ELITE SOCIETY · <Stars n={1} size={18} /> = 1 DIRECT · <Crown size={22} k={9} /> = 5 DIRECTS
      </div>
      <Grain opacity={0.06} />
    </AbsoluteFill>
  );
};
