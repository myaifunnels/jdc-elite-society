import { AbsoluteFill, Img, staticFile } from "remotion";
import { Builder, ROSTER, joinedBy, monthName, shortDate, starsOn } from "./roster";
import { Bauble, Bokeh, Drifts, LightString, Snow, Snowflake, XMAS_RED } from "./Christmas";

// Brand (JDC cobalt / chrome, dark mode)
export const BRAND = "#2962ff";
export const DEEP = "#0d36d9";
export const INK = "#010309";
export const GOLD = "linear-gradient(180deg, #fff0b0 0%, #f6c845 45%, #b8860b 100%)";
const GOLD_SOLID = "#f6c845";

export const fontFaces = `
@font-face { font-family: 'Display'; src: url('${staticFile("fonts/anton-latin-400-normal.woff2")}') format('woff2'); }
@font-face { font-family: 'Label'; font-weight: 400; src: url('${staticFile("fonts/barlow-condensed-latin-400-normal.woff2")}') format('woff2'); }
@font-face { font-family: 'Label'; font-weight: 600; src: url('${staticFile("fonts/barlow-condensed-latin-600-normal.woff2")}') format('woff2'); }
@font-face { font-family: 'Label'; font-weight: 700; src: url('${staticFile("fonts/barlow-condensed-latin-700-normal.woff2")}') format('woff2'); }
`;
export const DISPLAY = "'Display', Impact, 'Arial Narrow Bold', sans-serif";
export const LABEL = "'Label', 'Segoe UI', sans-serif";

const W = 1080;
const H = 1350;
const HEADER_H = 200;
const FOOTER_H = 62;
const LEFT_W = 430;
const GAP = 26;
const PAD = 34;
// Line-up framing: eye-to-chin as a share of tile width, eye line as a share of the photo area height.
const HEAD = 0.16;
const EYE_Y = 0.3;
// Builder of the day: every featured builder is drawn at one body size (owner, Nov 30).
// Eye-to-chin = HERO_HEAD px, eye line at HERO_EYE px from the panel top, face centred, from the `face` marker.
const HERO_HEAD = 80;
const HERO_EYE = 265;
// Final-set cards (owner, Dec 31): closer framing for everyone, so chest-up photos also reach the name (no body cut in half).
const FINAL_HEAD = 116;
const FINAL_EYE = 330;

// Owner, Dec 3: every 5 directs show as one gold crown instead of 5 stars (6 = crown + 1 star).
export const CROWN_EVERY = 5;
const GoldDefs = ({ id }: { id: string }) => (
  <defs>
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#fff0b0" />
      <stop offset=".5" stopColor="#f6c845" />
      <stop offset="1" stopColor="#b8860b" />
    </linearGradient>
  </defs>
);
export const Crown = ({ size, k = 0 }: { size: number; k?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,.6))" }}>
    <GoldDefs id={`c${k}-${size}`} />
    <path d="M2.2 7.2l5.2 4.6L12 3.6l4.6 8.2 5.2-4.6-2.1 10.6H4.3z M4.2 19.4h15.6v2.3H4.2z" fill={`url(#c${k}-${size})`} />
    <circle cx="12" cy="3.4" r="1.5" fill={`url(#c${k}-${size})`} />
    <circle cx="2.2" cy="7" r="1.4" fill={`url(#c${k}-${size})`} />
    <circle cx="21.8" cy="7" r="1.4" fill={`url(#c${k}-${size})`} />
  </svg>
);
const Star = ({ size, k }: { size: number; k: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,.6))" }}>
    <GoldDefs id={`g${k}-${size}`} />
    <path d="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9 5.6 21.4 7 14.3 1.7 9.3l7.2-.9z" fill={`url(#g${k}-${size})`} />
  </svg>
);

export const Stars = ({ n, size }: { n: number; size: number }) => {
  const crowns = Math.floor(n / CROWN_EVERY);
  const rest = n % CROWN_EVERY;
  return (
    <div style={{ display: "flex", gap: size * 0.18, justifyContent: "center", alignItems: "center" }}>
      {Array.from({ length: crowns }).map((_, i) => <Crown key={`c${i}`} size={size * 1.2} k={i} />)}
      {Array.from({ length: rest }).map((_, i) => <Star key={`s${i}`} size={size} k={i} />)}
    </div>
  );
};

export const GoldText = ({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) => (
  <span style={{ background: GOLD, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", ...style }}>{children}</span>
);

export const Grain = ({ opacity }: { opacity: number }) => (
  <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity, mixBlendMode: "overlay", pointerEvents: "none" }}>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#grain)" />
  </svg>
);

/** Line-up grid: picks the column count that gives the biggest tiles that still fit. */
export function layoutGrid(count: number, w: number, h: number, gap: number) {
  const slots = count + 1; // always leave at least one open "your name" slot
  let best = { cols: 1, rows: slots, tw: 0, th: 0 };
  for (let cols = 2; cols <= 8; cols++) {
    const rows = Math.ceil(slots / cols);
    const tw = (w - gap * (cols - 1)) / cols;
    const th = Math.min((h - gap * (rows - 1)) / rows, tw * 1.62);
    const twFit = Math.min(tw, th / 1.15);
    if (twFit * th > best.tw * best.th) best = { cols, rows, tw: twFit, th };
  }
  return best;
}

export const Initials = ({ b, size }: { b: Builder; size: number }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: DISPLAY,
      fontSize: size,
      color: "rgba(255,255,255,.18)",
      letterSpacing: 2,
    }}
  >
    {b.first[0]}
    {b.last[0]}
  </div>
);

// Owner, Dec 31: bodies must not look cut in half, and the fade into the name is soft. Eased stops, no visible line.
export const EASED = (from: string, to: string) =>
  `linear-gradient(180deg, ${[1, 0.96, 0.84, 0.65, 0.42, 0.2, 0.06, 0]
    .map((a, i) => `rgba(0,0,0,${a}) calc((${from}) + ((${to}) - (${from})) * ${(i / 7).toFixed(3)})`)
    .join(", ")})`;

/** `head`/`eyeY` override the shared framing for a whole grid (never for one builder). */
export const Tile = ({ b, date, w, h, stars, head = HEAD, eyeY = EYE_Y }: { b: Builder; date: string; w: number; h: number; stars?: number; head?: number; eyeY?: number }) => {
  const photoH = h * 0.66;
  const s = w / 180; // type scale relative to a 180px tile
  // Same scale and height for everyone: eye-to-chin spans HEAD of the tile width, the face is
  // centred horizontally, and the eye line sits at EYE_Y of the photo area.
  const face = b.face ?? { cx: 0.5, eye: 0.25, chin: 0.4 };
  const nameTop = Math.min(photoH - 8 * s, h - 4 - 92 * s);
  const bodyH = nameTop + 44 * s; // the body runs on behind the name
  const imgW = (head * w) / (face.chin - face.eye);
  const imgLeft = (w - 4) / 2 - face.cx * imgW;
  const imgTop = eyeY * photoH - face.eye * imgW;
  return (
    <div
      style={{
        width: w,
        height: h,
        position: "relative",
        borderRadius: 10,
        padding: 2,
        background: "linear-gradient(160deg, #fff0b0, #b8860b 40%, #5a4108 60%, #f6c845)",
        boxShadow: "0 8px 22px rgba(0,0,0,.55)",
      }}
    >
      <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 8, overflow: "hidden", background: "#000" }}>
        {/* black studio backdrop */}
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 55% at 50% 28%, #1b1f2b 0%, #07080c 60%, #000 100%)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: bodyH, overflow: "hidden", maskImage: EASED(`${nameTop - 22 * s}px`, `${bodyH}px`) }}>
          {b.photo ? (
            <Img
              src={staticFile(b.photo)}
              style={{ position: "absolute", width: imgW, left: imgLeft, top: imgTop, maskImage: EASED(`100% - ${34 * s}px`, "100%") }}
            />
          ) : (
            <Initials b={b} size={52 * s} />
          )}
        </div>
        <div
          style={{
            position: "absolute",
            top: 7 * s,
            left: 7 * s,
            padding: `${2 * s}px ${7 * s}px`,
            background: DEEP,
            color: "#fff",
            fontFamily: LABEL,
            fontWeight: 700,
            fontSize: 12 * s,
            letterSpacing: 1.5 * s,
            borderRadius: 3,
            transform: "skewX(-10deg)",
          }}
        >
          {shortDate(b.since ?? b.directs[0])}
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: nameTop, textAlign: "center", color: "#fff", textShadow: `0 ${2 * s}px ${10 * s}px rgba(0,0,0,.85)` }}>
          {/* long first names shrink to stay on one line, so the stars are never cut off */}
          <div style={{ fontFamily: DISPLAY, fontSize: 34 * s * Math.min(1, 10 / b.first.length), lineHeight: `${34 * s}px`, letterSpacing: 0.5, whiteSpace: "nowrap" }}>{b.first.toUpperCase()}</div>
          <div style={{ fontFamily: LABEL, fontWeight: 700, fontSize: 13 * s, letterSpacing: 2 * s, color: "#dfe6ff", marginTop: 3 * s }}>
            {b.last.toUpperCase()}
          </div>
          <div style={{ width: 46 * s, height: 1.5 * s, margin: `${6 * s}px auto`, background: GOLD }} />
          <Stars n={stars ?? starsOn(b, date)} size={15 * s} />
        </div>
      </div>
    </div>
  );
};

/** Line-up tile in the same look as the featured builder (owner, Nov 30): blue spotlight panel, no gold frame,
 *  date chip above the name, big name, stars. Faces use the same one-scale framing as Tile. */
const FINAL_TILE_HEAD = 0.22;
const FINAL_TILE_EYE = 0.44; // of the tile width
export const PanelTile = ({ b, date, w, h, stars, chipDate, soft }: { b: Builder; date: string; w: number; h: number; stars?: number; chipDate?: string; /** Full body behind the name with a soft fade. */ soft?: boolean }) => {
  const s = w / 180;
  const textTop = h - 104 * s; // chip above the name
  const photoH = soft ? textTop + 50 * s : h * 0.72;
  const face = b.face ?? { cx: 0.5, eye: 0.25, chin: 0.4 };
  const imgW = ((soft ? FINAL_TILE_HEAD : HEAD * 1.05) * w) / (face.chin - face.eye);
  const imgLeft = w / 2 - face.cx * imgW;
  const imgTop = (soft ? FINAL_TILE_EYE * w : 0.3 * photoH) - face.eye * imgW;
  return (
    <div style={{ width: w, height: h, position: "relative", borderRadius: 10 * s, overflow: "hidden", boxShadow: "0 10px 24px rgba(0,0,0,.6)", background: "#000" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 75% 45% at 50% 30%, rgba(41,98,255,.5), transparent 70%),
                       linear-gradient(135deg, rgba(255,255,255,.07) 0%, transparent 32%),
                       linear-gradient(180deg, #0a1640 0%, #040817 55%, #000 100%)`,
        }}
      />
      <div style={{ position: "absolute", left: "50%", top: -w * 0.1, width: w * 1.1, height: w * 1.1, transform: "translateX(-50%)", borderRadius: "50%", background: "radial-gradient(circle, rgba(64,120,255,.45) 0%, rgba(41,98,255,.2) 35%, transparent 68%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: photoH, overflow: "hidden", ...(soft ? { maskImage: EASED(`${textTop - 18 * s}px`, `${photoH}px`) } : {}) }}>
        {b.photo ? (
          <div style={{ position: "absolute", inset: 0, filter: "drop-shadow(-2px 0 4px rgba(150,190,255,.3)) drop-shadow(3px 0 6px rgba(255,214,170,.15))" }}>
            <Img src={staticFile(b.photo)} style={{ position: "absolute", width: imgW, left: imgLeft, top: imgTop, ...(soft ? { maskImage: EASED(`100% - ${34 * s}px`, "100%") } : {}) }} />
          </div>
        ) : (
          <Initials b={b} size={52 * s} />
        )}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: h * 0.55, background: soft ? "linear-gradient(180deg, transparent 0%, rgba(0,0,0,.18) 35%, rgba(0,0,0,.6) 65%, #000 100%)" : "linear-gradient(180deg, transparent 0%, rgba(0,0,0,.85) 45%, #000 100%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 10 * s, textAlign: "center", color: "#fff" }}>
        <div
          style={{
            display: "inline-block",
            padding: `${2 * s}px ${8 * s}px`,
            background: BRAND,
            fontFamily: LABEL,
            fontWeight: 700,
            fontSize: 12 * s,
            letterSpacing: 1.5 * s,
            transform: "skewX(-10deg)",
            boxShadow: "0 3px 10px rgba(41,98,255,.45)",
          }}
        >
          {shortDate(chipDate ?? b.since ?? b.directs[0])}
        </div>
        <div style={{ fontFamily: DISPLAY, fontSize: 36 * s * (soft ? Math.min(1, 9.5 / b.first.length) : 1), lineHeight: soft ? `${36 * s}px` : 1, whiteSpace: soft ? "nowrap" : undefined, textShadow: soft ? `0 ${2 * s}px ${10 * s}px rgba(0,0,0,.85)` : undefined, letterSpacing: 0.5, marginTop: 5 * s }}>{b.first.toUpperCase()}</div>
        <div style={{ fontFamily: LABEL, fontWeight: 700, fontSize: 13 * s, letterSpacing: 2.5 * s, color: "#dfe6ff", margin: `${3 * s}px 0 ${6 * s}px` }}>
          {b.last.toUpperCase()}
        </div>
        <Stars n={stars ?? starsOn(b, date)} size={15 * s} />
      </div>
    </div>
  );
};

export const OpenSlot = ({ w, h }: { w: number; h: number }) => {
  const s = w / 180;
  return (
    <div
      style={{
        width: w,
        height: h,
        borderRadius: 10,
        border: `${2 * s}px dashed rgba(246,200,69,.55)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        textAlign: "center",
        background: "rgba(10,20,60,.35)",
      }}
    >
      <div style={{ fontFamily: DISPLAY, fontSize: 46 * s, lineHeight: 1, color: GOLD_SOLID }}>+</div>
      <div style={{ fontFamily: LABEL, fontWeight: 700, fontSize: 15 * s, letterSpacing: 1.5 * s, marginTop: 6 * s, lineHeight: 1.15 }}>
        YOUR NAME
        <br />
        COULD BE HERE
      </div>
    </div>
  );
};

export const Poster = ({
  date,
  builder,
  chip,
  spotlight,
  xmas,
  monthStars,
  fullMonth,
  final,
}: {
  date: string;
  builder: string;
  chip?: string;
  spotlight?: boolean;
  /** Christmas look (owner, Dec 4 2026). */
  xmas?: boolean;
  /** Stars count only this month's directs (owner rule: a month card counts that month's leads only). */
  monthStars?: boolean;
  /** Line-up shows every builder of the card's month, not only those joined by the card's date (owner, Dec 15 2026). */
  fullMonth?: boolean;
  /** Matches the final month poster: closer framing, soft fade, ranking order (owner, Dec 31 2026). */
  final?: boolean;
}) => {
  const star = ROSTER.find((b) => b.id === builder);
  if (!star) throw new Error(`Unknown builder ${builder}`);
  // The card is a month card ("NOVEMBER"), so only builders with a direct in that month so far.
  // October-only builders (on the October and all-time posters) stay off it.
  const month = date.slice(0, 7);
  const asOf = fullMonth ? `${month}-31` : date;
  const everyone = ROSTER.filter((b) => joinedBy(b, asOf) && b.directs.some((d) => d.startsWith(month) && d <= asOf));
  const lineup = everyone.filter((b) => b.id !== builder);
  // newest first: stable sort by join date descending, later roster entries first on ties
  lineup.sort((a, b) => {
    const da = a.since ?? a.directs[0];
    const db = b.since ?? b.directs[0];
    if (da !== db) return da < db ? 1 : -1;
    return ROSTER.indexOf(b) - ROSTER.indexOf(a);
  });
  const st = (b: Builder) => (monthStars ? b.directs.filter((d) => d.startsWith(month) && d <= asOf).length : starsOn(b, asOf));
  if (final) {
    const first = (b: Builder) => b.directs.find((d) => d.startsWith(month))!;
    lineup.sort((a, b) => st(b) - st(a) || first(b).localeCompare(first(a)) || ROSTER.indexOf(a) - ROSTER.indexOf(b));
  }
  const totalDirects = everyone.reduce((n, b) => n + st(b), 0);
  const heroStars = st(star);

  const bodyTop = HEADER_H + 18;
  const bodyH = H - bodyTop - FOOTER_H - 14;
  const rightX = PAD + LEFT_W + GAP;
  const rightW = W - rightX - PAD;
  const LINEUP_HEAD = 44;
  const TOTALS_H = 112;
  const gridH = bodyH - LINEUP_HEAD - TOTALS_H - 30;
  const grid = layoutGrid(lineup.length, rightW, gridH, 12);
  const openSlots = Math.min(1, grid.cols * grid.rows - lineup.length); // owner (Nov 26): only one "your name" slot
  const hero = star.hero ?? { height: 1, x: 0, y: 0 };

  return (
    <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
      <style>{fontFaces}</style>
      {/* page background */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 80% 40% at 50% 0%, rgba(41,98,255,.38), transparent 70%),
                       radial-gradient(ellipse 60% 50% at 80% 70%, rgba(13,54,217,.18), transparent 70%),
                       linear-gradient(180deg, #050b24 0%, ${INK} 55%, #000 100%)`,
        }}
      />
      {xmas && (
        <>
          <AbsoluteFill style={{ background: "radial-gradient(ellipse 50% 30% at 15% 100%, rgba(215,38,61,.16), transparent 70%), radial-gradient(ellipse 45% 25% at 90% 0%, rgba(57,217,138,.10), transparent 70%)" }} />
          <Snow w={W} h={H} n={170} seed={3} />
          <Bauble x={640} len={58} r={17} color="#d7263d" k={1} />
          <Bauble x={716} len={96} r={21} color="#f6c845" k={2} />
          <Bauble x={796} len={44} r={15} color="#2962ff" k={3} />
          <LightString w={W} y={2} swags={4} sag={16} />
        </>
      )}

      {/* header */}
      <div style={{ position: "absolute", top: 34, left: PAD, right: PAD, height: HEADER_H - 34 }}>
        <Img src={staticFile("logo.png")} style={{ position: "absolute", right: 0, top: 0, width: 138 }} />
        <div style={{ fontFamily: DISPLAY, fontSize: 104, lineHeight: 0.95, color: "#fff", letterSpacing: 2, textShadow: `0 0 36px rgba(41,98,255,.55)`, display: "flex", alignItems: "center", gap: 14 }}>
          {monthName(date)}
          {xmas && <Snowflake size={54} />}
        </div>
        <div style={{ fontFamily: LABEL, fontWeight: 700, fontSize: 36, letterSpacing: 9, color: "#fff", marginTop: 6, display: "flex", alignItems: "center", gap: 14 }}>
          ELITE BUILDERS
          {final && <GoldText>OF THE MONTH</GoldText>}
          {xmas && !final && (
            <span style={{ fontSize: 18, letterSpacing: 4, padding: "4px 12px", borderRadius: 4, background: XMAS_RED, border: "1.5px solid #f6c845", transform: "skewX(-10deg)", display: "inline-block" }}>
              CHRISTMAS EDITION
            </span>
          )}
        </div>
        <div style={{ fontFamily: LABEL, fontWeight: 600, fontSize: 20, letterSpacing: 5, color: "#9db4ff", marginTop: 6, display: "flex", alignItems: "center", gap: 10 }}>
          {date.slice(0, 4)} · {everyone.length} BUILDER{everyone.length === 1 ? "" : "S"} ·
          <Stars n={1} size={18} />= 1 DIRECT
          {everyone.some((b) => st(b) >= CROWN_EVERY) && (
            <>
              {" · "}
              <Crown size={22} k={9} />= {CROWN_EVERY} DIRECTS
            </>
          )}
        </div>
      </div>

      {/* builder of the day */}
      <div style={{ position: "absolute", left: PAD, top: bodyTop, width: LEFT_W, height: bodyH, borderRadius: 18, overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(ellipse 75% 45% at 50% 32%, rgba(41,98,255,.42), transparent 70%),
                         linear-gradient(135deg, rgba(255,255,255,.07) 0%, transparent 32%),
                         linear-gradient(180deg, #0a1640 0%, #040817 55%, #000 100%)`,
          }}
        />
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 90% 80% at 50% 45%, transparent 55%, rgba(0,0,0,.75) 100%)" }} />
        <Grain opacity={0.22} />
        {xmas && (
          <>
            <Bokeh w={LEFT_W} h={bodyH} />
            <Snow w={LEFT_W} h={bodyH} n={60} seed={11} opacity={0.8} />
          </>
        )}
        {spotlight && (
          <>
            {/* soft light from above, falling behind the builder */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: `conic-gradient(from 166deg at 50% -6%, transparent 0deg, rgba(120,160,255,.13) 8deg, transparent 16deg, rgba(120,160,255,.09) 24deg, transparent 30deg)`,
                filter: "blur(6px)",
              }}
            />
            {/* cobalt halo behind head and shoulders */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: bodyH * 0.06,
                width: LEFT_W * 1.15,
                height: LEFT_W * 1.15,
                transform: "translateX(-50%)",
                borderRadius: "50%",
                background: `radial-gradient(circle, rgba(64,120,255,.55) 0%, rgba(41,98,255,.28) 32%, rgba(13,54,217,.10) 55%, transparent 70%)`,
              }}
            />
            {/* warm floor glow at the waist line */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: bodyH * 0.5,
                height: bodyH * 0.3,
                background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(246,200,69,.10), transparent 70%)",
              }}
            />
          </>
        )}
        {star.photo ? (
          // studio light: warm key, cool rim — never a blue glow on the person.
          // The light sits on a wrapper so a fade mask on the cutout never clips its glow.
          <div style={{ position: "absolute", inset: 0, filter: "drop-shadow(-3px 0 6px rgba(150,190,255,.35)) drop-shadow(4px 0 10px rgba(255,214,170,.18)) contrast(1.04)" }}>
            <Img
              src={staticFile(star.photo)}
              style={{
                position: "absolute",
                ...(star.face
                  ? (() => {
                      const w = (final ? FINAL_HEAD : HERO_HEAD) / (star.face.chin - star.face.eye);
                      return { width: w, left: LEFT_W / 2 - star.face.cx * w + hero.x, top: (final ? FINAL_EYE : HERO_EYE) - star.face.eye * w };
                    })()
                  : { height: bodyH * 0.74 * hero.height, left: "50%", top: 40 + hero.y, transform: `translateX(calc(-50% + ${hero.x}px))` }),
                ...(final ? { maskImage: EASED("100% - 110px", "100%") } : hero.fade ? { maskImage: "linear-gradient(180deg, #000 78%, transparent 100%)", WebkitMaskImage: "linear-gradient(180deg, #000 78%, transparent 100%)" } : {}),
              }}
            />
          </div>
        ) : (
          <Initials b={star} size={140} />
        )}
        {/* lower fade so the name sits on near-black */}
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: bodyH * 0.42, background: final ? "linear-gradient(180deg, transparent 0%, rgba(0,0,0,.12) 18%, rgba(0,0,0,.4) 38%, rgba(0,0,0,.78) 58%, #000 82%)" : "linear-gradient(180deg, transparent 0%, rgba(0,0,0,.85) 45%, #000 100%)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 34, textAlign: "center", color: "#fff" }}>
          <div
            style={{
              display: "inline-block",
              padding: "5px 16px",
              background: xmas ? XMAS_RED : BRAND,
              border: xmas ? "1.5px solid #f6c845" : undefined,
              fontFamily: LABEL,
              fontWeight: 700,
              fontSize: 22,
              letterSpacing: 4,
              transform: "skewX(-10deg)",
              borderRadius: 4,
              marginBottom: 14,
            }}
          >
            {chip ?? `TODAY · ${shortDate(date)}`}
          </div>
          <div style={{ fontFamily: DISPLAY, fontSize: Math.min(112, Math.floor((LEFT_W - 40) / (0.48 * star.first.length))), lineHeight: 0.92, letterSpacing: 1, textShadow: "0 4px 18px rgba(0,0,0,.7)" }}>
            {star.first.toUpperCase()}
          </div>
          <div style={{ fontFamily: LABEL, fontWeight: 700, fontSize: 30, letterSpacing: 8, color: "#e6ecff", marginTop: 8 }}>{star.last.toUpperCase()}</div>
          <div style={{ marginTop: 16 }}>
            <Stars n={heroStars} size={34} />
          </div>
        </div>
      </div>

      {/* line-up */}
      <div style={{ position: "absolute", left: rightX, top: bodyTop, width: rightW, height: bodyH }}>
        <div style={{ height: LINEUP_HEAD, display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ fontFamily: LABEL, fontWeight: 700, fontSize: 25, letterSpacing: 6, color: "#fff", whiteSpace: "nowrap" }}>THE ELITE LINE-UP</div>
          <div style={{ flex: 1, height: 1.5, background: GOLD, opacity: 0.8 }} />
        </div>
        <div
          style={{
            marginTop: 8,
            height: gridH,
            // a short last row is centred on the final set, like the month poster
            ...(final ? { display: "flex", flexWrap: "wrap" } : { display: "grid", gridTemplateColumns: `repeat(${grid.cols}, ${grid.tw}px)`, gridAutoRows: `${grid.th}px` }),
            gap: 12,
            justifyContent: "center",
            alignContent: "start",
          }}
        >
          {lineup.map((b) => (
            <PanelTile key={b.id} b={b} date={date} w={grid.tw} h={grid.th} stars={st(b)} chipDate={monthStars ? b.directs.find((d) => d.startsWith(month)) : undefined} soft={final} />
          ))}
          {Array.from({ length: openSlots }).map((_, i) => (
            <OpenSlot key={`open-${i}`} w={grid.tw} h={grid.th} />
          ))}
        </div>
        {/* totals */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: TOTALS_H,
            borderRadius: 12,
            border: "1.5px solid rgba(246,200,69,.6)",
            background: "linear-gradient(180deg, rgba(13,54,217,.35), rgba(1,3,9,.9))",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
            color: "#fff",
            textAlign: "center",
          }}
        >
          <div>
            <div style={{ fontFamily: DISPLAY, fontSize: 52, lineHeight: 1 }}>{everyone.length}</div>
            <div style={{ fontFamily: LABEL, fontWeight: 700, fontSize: 16, letterSpacing: 3, color: "#c9d6ff" }}>ELITE BUILDERS</div>
          </div>
          <div style={{ width: 1, height: 64, background: "rgba(246,200,69,.5)" }} />
          <div>
            <div style={{ fontFamily: DISPLAY, fontSize: 52, lineHeight: 1, display: "flex", alignItems: "center", gap: 8, justifyContent: "center" }}>
              {totalDirects}
              <Stars n={1} size={30} />
            </div>
            <div style={{ fontFamily: LABEL, fontWeight: 700, fontSize: 16, letterSpacing: 3, color: "#c9d6ff" }}>TOTAL DIRECTS</div>
          </div>
          <div style={{ width: 1, height: 64, background: "rgba(246,200,69,.5)" }} />
          <div style={{ fontFamily: LABEL, fontWeight: 700, fontSize: 20, letterSpacing: 2, lineHeight: 1.25 }}>
            REFER A PARTNER
            <br />
            <GoldText>YOU&apos;RE NEXT</GoldText>
          </div>
        </div>
      </div>

      {xmas && <Drifts w={W} h={120} />}
      {/* footer */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: FOOTER_H,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: LABEL,
          fontWeight: 700,
          fontSize: 22,
          letterSpacing: 12,
          color: "#fff",
        }}
      >
        {xmas && !final ? "MERRY CHRISTMAS · JDC ELITE SOCIETY" : "JDC ELITE SOCIETY"}
      </div>
      <Grain opacity={0.06} />
    </AbsoluteFill>
  );
};
