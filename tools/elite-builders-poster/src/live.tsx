// Motion shared by the animated posters: a 12 s cycle that loops without a visible join.
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

/** Length of the animated version, in frames at 30 fps. */
export const MONTH_LIVE_FRAMES = 360;

/** Frame of the cycle the video opens on: every card has landed, and the leaders land at 6.0 s, on the big hit of the music. */
const LOOP_START = 186;
/** Frames the cards take to leave before they are dealt again. */
const EXIT = 14;

/** Light running round a card's gold frame. Border only, so it never crosses a face. */
export const FrameShine = ({ p, r }: { p: number; r: number }) =>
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
export const GLOW_LOOP = 45;

/** Highlight that keeps looping on a leader's card: a light circling the gold frame and a glow that breathes behind it. */
export const LeaderGlow = ({ f, r, rgb = "246,200,69" }: { f: number; r: number; /** Metal colour, default gold. */ rgb?: string }) => {
  if (f <= 0) return null;
  const on = Math.min(1, f / 20);
  const breathe = 0.5 - 0.5 * Math.cos((f / GLOW_LOOP) * Math.PI * 2);
  const a = (f / GLOW_LOOP) * 360;
  const ring = `conic-gradient(from ${a}deg, transparent 0deg, transparent 60deg, rgb(${rgb}) 120deg, #fff 172deg, transparent 182deg, transparent 240deg, rgb(${rgb}) 300deg, #fff 352deg, transparent 360deg)`;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: r, boxShadow: `0 0 ${18 + 30 * breathe}px ${2 + 7 * breathe}px rgba(${rgb},${0.35 + 0.5 * breathe})` }} />
      <div style={{ position: "absolute", inset: -3, borderRadius: r + 3, padding: 6, background: ring, mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)" }} />
    </div>
  );
};

/** Everything a poster needs to move. With `live` off every value is the finished still. */
export const useLive = (live: boolean) => {
  // The video opens on the finished poster (good thumbnail) and re-deals the cards near the end, so its last
  // frame runs straight into its first: `f` is the frame of that cycle, starting LOOP_START in.
  const f = (useCurrentFrame() + LOOP_START) % MONTH_LIVE_FRAMES;
  const { fps } = useVideoConfig();
  const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
  /** Card entrance: rises, grows (or slams down, when `from` is above 1) and fades in at frame `at`. */
  const enter = (at: number, rise = 46, from = 0.86): React.CSSProperties => {
    if (!live) return {};
    const k = spring({ frame: f - at, fps, config: { damping: 15, stiffness: 120, mass: 0.8 } });
    const out = interpolate(f, [MONTH_LIVE_FRAMES - EXIT, MONTH_LIVE_FRAMES - 1], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
    return { opacity: interpolate(f - at, [0, 8], [0, 1], clamp) * (1 - out), transform: `translateY(${(1 - k) * rise}px) scale(${(from + (1 - from) * k) * (1 - 0.06 * out)})` };
  };
  const shine = (at: number) => (live ? (f - at) / 34 : 0);
  const count = (n: number) => (live ? Math.round(interpolate(f, [6, 106], [0, n], { ...clamp, easing: Easing.out(Easing.quad) })) : n);
  const pulse = live ? 1 + 0.07 * Math.max(0, Math.sin((f / 45) * Math.PI)) : 1;
  const wipe = live ? interpolate(f, [28, 54], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }) * interpolate(f, [MONTH_LIVE_FRAMES - EXIT, MONTH_LIVE_FRAMES - 1], [1, 0], clamp) : 1;
  return { f, enter, shine, count, pulse, wipe };
};
