import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { RecapSpec, monthName, rankingFor } from "./roster";
import { Drifts, LightString, Snow, Snowflake, XMAS_RED } from "./Christmas";
import { BRAND, CROWN_EVERY, Crown, DISPLAY, GOLD, GoldText, Grain, INK, LABEL, OpenSlot, Stars, Tile, fontFaces, layoutGrid } from "./Poster";

const PAD = 34;
const HEADER_H = 236;
const FOOTER_H = 62;

/** Length of the animated version, in frames at 30 fps. */
export const MONTH_LIVE_FRAMES = 360;

/** Frame of the cycle the video opens on: every card has landed, and the leaders land at 6.0 s, on the big hit of the music. */
const LOOP_START = 186;
/** Frames the cards take to leave before they are dealt again. */
const EXIT = 14;

/** Light running round a card's gold frame. Border only, so it never crosses a face. */
const FrameShine = ({ p, r }: { p: number; r: number }) =>
  p <= 0 || p >= 1 ? null : (
    <div
      style={{
        position: "absolute",
        inset: 0,
        borderRadius: r,
        padding: 3,
        background: `linear-gradient(115deg, transparent ${p * 160 - 50}%, #fff ${p * 160 - 30}%, transparent ${p * 160 - 10}%)`,
        mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
        filter: "drop-shadow(0 0 6px rgba(255,240,176,.9))",
      }}
    />
  );

/** Frames per turn of the leaders' looping highlight: two beats of the music (80 BPM). Divides MONTH_LIVE_FRAMES. */
const GLOW_LOOP = 45;

/** Highlight that keeps looping on a leader's card: a light circling the gold frame and a glow that breathes behind it. */
const LeaderGlow = ({ f, r }: { f: number; r: number }) => {
  if (f <= 0) return null;
  const on = Math.min(1, f / 20);
  const breathe = 0.5 - 0.5 * Math.cos((f / GLOW_LOOP) * Math.PI * 2);
  const a = (f / GLOW_LOOP) * 360;
  const ring = `conic-gradient(from ${a}deg, transparent 0deg, transparent 60deg, #f6c845 120deg, #fff 172deg, transparent 182deg, transparent 240deg, #f6c845 300deg, #fff 352deg, transparent 360deg)`;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: r, boxShadow: `0 0 ${18 + 30 * breathe}px ${2 + 7 * breathe}px rgba(246,200,69,${0.35 + 0.5 * breathe})` }} />
      <div style={{ position: "absolute", inset: -3, borderRadius: r + 3, padding: 6, background: ring, mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)" }} />
    </div>
  );
};

/**
 * Month recap: the builders with the most directs that month share a highlighted panel at the top,
 * everyone else follows below in ranking order. Counts that month's directs only.
 */
export const MonthPoster = ({ spec, live = false }: { spec: RecapSpec; /** Animated version (MP4). */ live?: boolean }) => {
  const [W, H] = spec.size ?? [1080, 1350];
  const big = W > 1080;
  const TOP_H = big ? 590 : 470;
  // The video opens on the finished poster (good thumbnail) and re-deals the cards near the end, so its last
  // frame runs straight into its first: `f` is the frame of that cycle, starting LOOP_START in.
  const f = (useCurrentFrame() + LOOP_START) % MONTH_LIVE_FRAMES;
  const { fps } = useVideoConfig();
  const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
  /** Card entrance: rises, grows and fades in at frame `at`. */
  const enter = (at: number, rise = 46): React.CSSProperties => {
    if (!live) return {};
    const k = spring({ frame: f - at, fps, config: { damping: 15, stiffness: 120, mass: 0.8 } });
    const out = interpolate(f, [MONTH_LIVE_FRAMES - EXIT, MONTH_LIVE_FRAMES - 1], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
    return { opacity: interpolate(f - at, [0, 8], [0, 1], clamp) * (1 - out), transform: `translateY(${(1 - k) * rise}px) scale(${(0.86 + 0.14 * k) * (1 - 0.06 * out)})` };
  };
  const shine = (at: number) => (live ? (f - at) / 34 : 0);
  const count = (n: number) => (live ? Math.round(interpolate(f, [6, 106], [0, n], { ...clamp, easing: Easing.out(Easing.quad) })) : n);
  const pulse = live ? 1 + 0.07 * Math.max(0, Math.sin((f / 45) * Math.PI)) : 1;
  const wipe = live ? interpolate(f, [28, 54], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }) * interpolate(f, [MONTH_LIVE_FRAMES - EXIT, MONTH_LIVE_FRAMES - 1], [1, 0], clamp) : 1;
  const builders = rankingFor(spec.months, spec.exclude, spec.extra);
  const best = builders[0].n;
  // when everyone ties there is no leaders panel, just the line-up
  const leaders = spec.top ? builders.slice(0, spec.top) : builders.every((x) => x.n === best) ? [] : builders.filter((x) => x.n === best);
  // line-up below the leaders: most stars first, then newest first (latest first direct at the top-left)
  const rest = builders.filter((x) => !leaders.includes(x)).sort((a, b) => b.n - a.n || b.first.localeCompare(a.first));
  const total = builders.reduce((n, x) => n + x.n, 0);
  const mon = spec.title ?? monthName(`${spec.months[0]}-01`);

  const topY = HEADER_H + (spec.xmas ? 22 : 4);
  const restY = leaders.length ? topY + TOP_H + 22 : topY + 8;
  const headH = 40;
  const gridH = H - FOOTER_H - 14 - restY - headH - 8;
  const gridW = W - PAD * 2;
  const grid = layoutGrid(rest.length, gridW, gridH, 12);
  // Owner (Nov 26): only one "+ YOUR NAME COULD BE HERE" slot.
  const openSlots = Math.min(1, grid.cols * grid.rows - rest.length);

  const lg = 18;
  const ltw = Math.min(big ? 366 : 300, (gridW - 4 - 40 - lg * (leaders.length - 1)) / leaders.length);
  const lth = TOP_H - 4 - 110;
  // video: line-up cards are dealt on sixteenths; a long line-up is dealt faster so everyone is in before the loop point
  const deal = rest.length > 16 ? 3.75 : 5.625;
  const left0 = (gridW - 4 - (ltw * leaders.length + lg * (leaders.length - 1))) / 2;

  return (
    <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
      <style>{fontFaces}</style>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 80% 40% at 50% 0%, rgba(41,98,255,.42), transparent 70%),
                       radial-gradient(ellipse 60% 50% at 20% 75%, rgba(13,54,217,.16), transparent 70%),
                       linear-gradient(180deg, #050b24 0%, ${INK} 55%, #000 100%)`,
        }}
      />

      {spec.xmas && <Snow w={W} h={H} n={150} seed={3} opacity={0.6} frame={live ? f + 1 : 0} loop={live ? MONTH_LIVE_FRAMES : 0} />}
      {spec.xmas && <LightString w={W} y={2} swags={4} sag={20} frame={live ? f : undefined} />}

      {/* header */}
      <div style={{ position: "absolute", top: spec.xmas ? 48 : 34, left: PAD, right: PAD, height: HEADER_H - 34 }}>
        <Img src={staticFile("logo.png")} style={{ position: "absolute", right: 0, top: 0, width: big ? 170 : 138 }} />
        <div style={{ fontFamily: DISPLAY, fontSize: 112, lineHeight: 0.95, color: "#fff", letterSpacing: 2, textShadow: `0 0 36px rgba(41,98,255,.55)` }}>
          {mon}
          {spec.xmas && <span style={{ marginLeft: 18 }}><Snowflake size={58} spin={live ? f * (300 / MONTH_LIVE_FRAMES) : 0} /></span>}
        </div>
        <div style={{ fontFamily: LABEL, fontWeight: 700, fontSize: 38, letterSpacing: 9, color: "#fff", marginTop: 6 }}>
          ELITE BUILDERS <GoldText>{spec.tag ?? "OF THE MONTH"}</GoldText>
        </div>
        <div style={{ fontFamily: LABEL, fontWeight: 600, fontSize: 20, letterSpacing: 5, color: "#9db4ff", marginTop: 8, display: "flex", alignItems: "center", gap: 10 }}>
          {spec.range ?? spec.months[0].slice(0, 4)} · {live ? <span style={{ display: "inline-block", minWidth: 24, textAlign: "center" }}>{count(builders.length)}</span> : builders.length} BUILDERS · {live ? <span style={{ display: "inline-block", minWidth: 24, textAlign: "center" }}>{count(total)}</span> : total} DIRECTS ·
          <Stars n={1} size={18} />= 1 DIRECT
          {builders.some((x) => x.n >= CROWN_EVERY) && (
            <>
              {" · "}
              <Crown size={22} k={9} />= {CROWN_EVERY} DIRECTS
            </>
          )}
        </div>
      </div>

      {/* leaders */}
      {leaders.length > 0 && <div style={{ position: "absolute", left: PAD, top: topY, width: gridW, height: TOP_H, borderRadius: 18, overflow: "hidden", padding: 2, background: "linear-gradient(160deg, #fff0b0, #b8860b 40%, #5a4108 60%, #f6c845)" }}>
        <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 16, overflow: "hidden", background: "linear-gradient(180deg, #0a1640 0%, #040817 60%, #000 100%)" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(41,98,255,.45), transparent 70%)" }} />
          <Grain opacity={0.2} />
          <div style={{ position: "absolute", top: 20, left: 0, right: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 16, color: "#fff" }}>
            <div style={{ transform: `scale(${pulse})` }}>{spec.top ? <Crown size={48} k={8} /> : <Stars n={best} size={40} />}</div>
            <div style={{ padding: "5px 16px", background: spec.xmas ? XMAS_RED : BRAND, fontFamily: LABEL, fontWeight: 700, fontSize: 24, letterSpacing: 4, transform: "skewX(-10deg)", borderRadius: 4 }}>
              {spec.top ? `TOP ${spec.top} BUILDERS OF ${mon}` : leaders.length > 1 ? `TOP BUILDERS · ${best} DIRECTS EACH` : `TOP BUILDER · ${best} DIRECTS`}
            </div>
          </div>
          {leaders.map((x, i) => (
            <div key={x.b.id} style={{ position: "absolute", left: left0 + i * (ltw + lg), top: 96, width: ltw, height: lth, ...enter(4 + i * 11.25, 70) }}>
              <Tile b={{ ...x.b, since: x.first }} date={x.reached} w={ltw} h={lth} stars={x.n} />
              {spec.top && (
                <div style={{ position: "absolute", right: 14, top: 12, fontFamily: DISPLAY, fontSize: 46, lineHeight: 1.1 }}>
                  <GoldText>#{i + 1}</GoldText>
                </div>
              )}
              {live && <LeaderGlow f={f - 51 - i * (GLOW_LOOP / 2)} r={10} />}
            </div>
          ))}
        </div>
      </div>}

      {/* everyone else */}
      <div style={{ position: "absolute", left: PAD, top: restY, width: gridW }}>
        <div style={{ height: headH, display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ fontFamily: LABEL, fontWeight: 700, fontSize: 24, letterSpacing: 6, color: "#fff", whiteSpace: "nowrap" }}>THE ELITE LINE-UP</div>
          <div style={{ flex: 1, height: 1.5, background: GOLD, opacity: 0.8, transform: `scaleX(${wipe})`, transformOrigin: "left" }} />
        </div>
        <div
          style={{
            marginTop: 8,
            height: gridH,
            display: "flex", // a short last row is centred
            flexWrap: "wrap",
            gap: 12,
            justifyContent: "center",
            alignContent: "start",
          }}
        >
          {rest.map((x, i) => (
            <div key={x.b.id} style={{ position: "relative", width: grid.tw, height: grid.th, ...enter(26 + i * deal) }}>
            <Tile b={{ ...x.b, since: x.first }} date={x.reached} w={grid.tw} h={grid.th} stars={x.n} head={0.225} eyeY={0.41} />
            <FrameShine p={shine(176 + i * (rest.length > 16 ? 4 : 7))} r={10} />
            </div>
          ))}
          {Array.from({ length: openSlots }).map((_, i) => (
            <div key={`open-${i}`} style={enter(26 + rest.length * deal)}>
              <div style={live && f > 170 ? { transform: `scale(${1 + (pulse - 1) * 0.5})` } : {}}><OpenSlot w={grid.tw} h={grid.th} /></div>
            </div>
          ))}
        </div>
      </div>

      {spec.xmas && <Drifts w={W} h={90} />}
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
        JDC ELITE SOCIETY
      </div>
      <Grain opacity={0.06} />
    </AbsoluteFill>
  );
};
