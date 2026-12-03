import { AbsoluteFill, Img, staticFile } from "remotion";
import { Builder, monthName, monthRanking } from "./roster";
import { BRAND, CROWN_EVERY, Crown, DISPLAY, GOLD, GoldText, Grain, INK, LABEL, Stars, fontFaces } from "./Poster";

/**
 * Month leaderboard (owner, Dec 3): #1, #2, #3 on a podium (each a step smaller), then the next three
 * (the 2-star builders in November) in a row, then every other builder of the month as a name list.
 */
const W = 1080;
const H = 1350;
const PAD = 34;
const INNER = W - PAD * 2;

const MEDAL = {
  1: "linear-gradient(160deg, #fff0b0, #b8860b 40%, #5a4108 60%, #f6c845)",
  2: "linear-gradient(160deg, #ffffff, #9aa6b8 40%, #4b5363 60%, #dfe6f0)",
  3: "linear-gradient(160deg, #ffd2a8, #b0682e 40%, #5b3114 60%, #e3a06a)",
} as const;
const MEDAL_TEXT = { 1: GOLD, 2: "linear-gradient(180deg, #ffffff 0%, #c9d1dd 50%, #7d8797 100%)", 3: "linear-gradient(180deg, #ffe0c2 0%, #d98c4c 50%, #8a4a1c 100%)" } as const;

/** Photo framed by its face marker: eye-to-chin = head px, eye line at eyeY px, face centred at cx px. */
export const FacePhoto = ({ b, head, eyeY, cx }: { b: Builder; head: number; eyeY: number; cx: number }) => {
  if (!b.photo) {
    return (
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: head * 1.1, color: "rgba(255,255,255,.22)" }}>
        {b.first[0]}
        {b.last[0]}
      </div>
    );
  }
  const face = b.face ?? { cx: 0.5, eye: 0.25, chin: 0.4 };
  const imgW = head / (face.chin - face.eye);
  return <Img src={staticFile(b.photo)} style={{ position: "absolute", width: imgW, left: cx - face.cx * imgW, top: eyeY - face.eye * imgW }} />;
};

export const Spotlight = ({ strength = 0.5 }: { strength?: number }) => (
  <>
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `radial-gradient(ellipse 75% 45% at 50% 28%, rgba(41,98,255,${strength}), transparent 70%),
                     linear-gradient(135deg, rgba(255,255,255,.07) 0%, transparent 32%),
                     linear-gradient(180deg, #0a1640 0%, #040817 55%, #000 100%)`,
      }}
    />
    <Grain opacity={0.18} />
  </>
);

const RankBadge = ({ rank, size, fill }: { rank: number; size: number; fill: string }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      background: fill,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: DISPLAY,
      fontSize: size * 0.5,
      color: INK,
      boxShadow: "0 6px 16px rgba(0,0,0,.65)",
      border: `${Math.max(3, size * 0.06)}px solid ${INK}`,
    }}
  >
    {rank}
  </div>
);

export type Entry = { b: Builder; n: number };

/** Podium card: rank 1 biggest. Head size grows with the card so #1 reads strongest. */
const PodiumCard = ({ e, rank, w, h }: { e: Entry; rank: 1 | 2 | 3; w: number; h: number }) => {
  const s = w / 300;
  const photoH = h * 0.66;
  return (
    <div style={{ position: "relative", width: w, height: h }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 18 * s, padding: rank === 1 ? 4 : 3, background: MEDAL[rank], boxShadow: rank === 1 ? "0 0 46px rgba(246,200,69,.35), 0 14px 34px rgba(0,0,0,.7)" : "0 12px 28px rgba(0,0,0,.65)" }}>
        <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 15 * s, overflow: "hidden", background: "#000" }}>
          <Spotlight strength={rank === 1 ? 0.6 : 0.45} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: "100%", overflow: "hidden", filter: "drop-shadow(-2px 0 5px rgba(150,190,255,.3)) drop-shadow(3px 0 8px rgba(255,214,170,.15))" }}>
            <FacePhoto b={e.b} head={w * 0.19 * Math.min(1.25, Math.max(1, h / w / 1.6))} eyeY={photoH * 0.36} cx={w / 2 - 4} />
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: h * 0.52, background: "linear-gradient(180deg, transparent 0%, rgba(0,0,0,.8) 30%, #000 60%)" }} />
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 18 * s, textAlign: "center", color: "#fff" }}>
            {rank === 1 && (
              <div
                style={{
                  display: "inline-block",
                  padding: `${4 * s}px ${14 * s}px`,
                  background: BRAND,
                  fontFamily: LABEL,
                  fontWeight: 700,
                  fontSize: 16 * s,
                  letterSpacing: 3 * s,
                  transform: "skewX(-10deg)",
                  borderRadius: 3,
                  boxShadow: "0 3px 12px rgba(41,98,255,.5)",
                  marginBottom: 8 * s,
                }}
              >
                TOP BUILDER
              </div>
            )}
            <div style={{ fontFamily: DISPLAY, fontSize: (rank === 1 ? 66 : 58) * s, lineHeight: 1, letterSpacing: 0.5, textShadow: "0 4px 16px rgba(0,0,0,.7)" }}>{e.b.first.toUpperCase()}</div>
            <div style={{ fontFamily: LABEL, fontWeight: 700, fontSize: 19 * s, letterSpacing: 4 * s, color: "#dfe6ff", margin: `${4 * s}px 0 ${10 * s}px` }}>{e.b.last.toUpperCase()}</div>
            <Stars n={e.n} size={(rank === 1 ? 30 : 26) * s} />
            <div style={{ fontFamily: LABEL, fontWeight: 700, fontSize: 17 * s, letterSpacing: 3 * s, marginTop: 8 * s }}>
              <span style={{ background: MEDAL_TEXT[rank], WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>{e.n} DIRECTS</span>
            </div>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: "50%", top: -(rank === 1 ? 40 : 32), transform: "translateX(-50%)" }}>
        <RankBadge rank={rank} size={rank === 1 ? 80 : 64} fill={MEDAL_TEXT[rank]} />
      </div>
    </div>
  );
};

/** Wide card for #4 to #6: photo left, name right. */
const RowCard = ({ e, rank, w, h }: { e: Entry; rank: number; w: number; h: number }) => {
  const pw = h * 0.86;
  return (
    <div style={{ position: "relative", width: w, height: h, borderRadius: 14, padding: 2, background: "linear-gradient(160deg, rgba(246,200,69,.9), rgba(184,134,11,.5) 45%, rgba(41,98,255,.6))", boxShadow: "0 10px 24px rgba(0,0,0,.6)" }}>
      <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 12, overflow: "hidden", background: "#000" }}>
        <Spotlight strength={0.35} />
        <div style={{ position: "absolute", left: 0, top: 0, width: pw, height: "100%", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 50% 35%, rgba(64,120,255,.5), transparent 70%)" }} />
          <FacePhoto b={e.b} head={pw * 0.27} eyeY={h * 0.36} cx={pw / 2} />
          <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: pw * 0.35, background: "linear-gradient(90deg, transparent, #02050f)" }} />
        </div>
        <div style={{ position: "absolute", left: pw - 6, right: 10, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center", color: "#fff" }}>
          <div style={{ fontFamily: DISPLAY, fontSize: 44, lineHeight: 1, letterSpacing: 0.5 }}>{e.b.first.toUpperCase()}</div>
          <div style={{ fontFamily: LABEL, fontWeight: 700, fontSize: 15, letterSpacing: 2.5, color: "#dfe6ff", margin: "4px 0 10px" }}>{e.b.last.toUpperCase()}</div>
          <div style={{ display: "flex" }}>
            <Stars n={e.n} size={22} />
          </div>
        </div>
      </div>
    </div>
  );
};

/** One line of the "more builders" list: round photo, name, stars. */
export const NameChip = ({ e, w, h }: { e: Entry; w: number; h: number }) => {
  const d = h - 10;
  return (
    <div style={{ width: w, height: h, borderRadius: h / 2, background: "linear-gradient(90deg, rgba(41,98,255,.28), rgba(10,22,64,.55))", border: "1px solid rgba(157,180,255,.28)", display: "flex", alignItems: "center", gap: 10, padding: "0 14px 0 5px", boxSizing: "border-box" }}>
      <div style={{ position: "relative", width: d, height: d, borderRadius: "50%", overflow: "hidden", flexShrink: 0, background: "radial-gradient(circle at 50% 35%, #2a4bb8, #0a1640)", border: "1.5px solid rgba(246,200,69,.7)" }}>
        <FacePhoto b={e.b} head={d * 0.36} eyeY={d * 0.42} cx={d / 2} />
      </div>
      <div style={{ flex: 1, minWidth: 0, color: "#fff", fontFamily: LABEL, whiteSpace: "nowrap", overflow: "hidden", lineHeight: 1.05 }}>
        <div style={{ fontFamily: DISPLAY, fontSize: 21 * (h / 50), letterSpacing: 0.5 }}>{e.b.first.toUpperCase()}</div>
        <div style={{ fontWeight: 700, fontSize: 13 * (h / 50), letterSpacing: 1.5, color: "#9db4ff" }}>{e.b.last.toUpperCase()}</div>
      </div>
      <Stars n={e.n} size={15 * (h / 50)} />
    </div>
  );
};

export const OpenChip = ({ w, h }: { w: number; h: number }) => (
  <div style={{ width: w, height: h, borderRadius: h / 2, border: "1.5px dashed rgba(246,200,69,.6)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: LABEL, fontWeight: 700, fontSize: 18 * (h / 50), letterSpacing: 1.5, color: "#fff", boxSizing: "border-box" }}>
    <GoldText style={{ fontFamily: DISPLAY, fontSize: 26 * (h / 50), marginRight: 8 }}>+</GoldText> YOUR NAME HERE
  </div>
);

const SectionLabel = ({ children, top }: { children: React.ReactNode; top: number }) => (
  <div style={{ position: "absolute", left: PAD, right: PAD, top, display: "flex", alignItems: "center", gap: 14, color: "#fff", fontFamily: LABEL, fontWeight: 700, fontSize: 22, letterSpacing: 5 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, whiteSpace: "nowrap" }}>{children}</div>
    <div style={{ flex: 1, height: 1.5, background: "linear-gradient(90deg, rgba(246,200,69,.7), transparent)" }} />
  </div>
);

export const LeaderboardPoster = ({ month }: { month: string }) => {
  const all = monthRanking(month);
  const top3 = all.slice(0, 3);
  const next3 = all.slice(3, 6);
  const others = all.slice(6);
  const mon = monthName(`${month}-01`);
  const totalDirects = all.reduce((t, x) => t + x.n, 0);

  // podium
  const gap = 22;
  const w1 = 356;
  const w2 = (INNER - w1 - gap * 2) / 2;
  const podiumBottom = 792;
  const h1 = 572;
  const h2 = 500;
  const h3 = 456;

  // 2-star row
  const rowLabelTop = 816;
  const rowTop = 858;
  const rowH = 176;
  const rowGap = 16;
  const rowW = (INNER - rowGap * 2) / 3;

  // list
  const listLabelTop = 1058;
  const listTop = 1098;
  const cols = 4;
  const chipGap = 12;
  const chipW = (INNER - chipGap * (cols - 1)) / cols;
  const chipH = 50;
  const slots = others.length + 1;

  return (
    <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
      <style>{fontFaces}</style>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 70% 38% at 50% 30%, rgba(41,98,255,.42), transparent 70%),
                       radial-gradient(ellipse 60% 40% at 50% 85%, rgba(13,54,217,.16), transparent 70%),
                       linear-gradient(180deg, #050b24 0%, ${INK} 60%, #000 100%)`,
        }}
      />

      {/* header */}
      <div style={{ position: "absolute", top: 30, left: PAD, right: PAD }}>
        <Img src={staticFile("logo.png")} style={{ position: "absolute", right: 0, top: 0, width: 112 }} />
        <div style={{ fontFamily: LABEL, fontWeight: 700, fontSize: 26, letterSpacing: 10, color: "#9db4ff" }}>ELITE BUILDERS</div>
        <div style={{ fontFamily: DISPLAY, fontSize: 84, lineHeight: 1, color: "#fff", letterSpacing: 2, marginTop: 2, textShadow: "0 0 36px rgba(41,98,255,.55)" }}>
          <GoldText>{mon}</GoldText> LEADERBOARD
        </div>
        <div style={{ fontFamily: LABEL, fontWeight: 600, fontSize: 19, letterSpacing: 4, color: "#9db4ff", marginTop: 8, display: "flex", alignItems: "center", gap: 9 }}>
          <Stars n={1} size={17} />= 1 DIRECT ·<Crown size={21} k={7} />= {CROWN_EVERY} DIRECTS · {all.length} BUILDERS · {totalDirects} DIRECTS
        </div>
      </div>

      {/* podium: #2 left, #1 centre, #3 right */}
      {top3[1] && (
        <div style={{ position: "absolute", left: PAD, top: podiumBottom - h2 }}>
          <PodiumCard e={top3[1]} rank={2} w={w2} h={h2} />
        </div>
      )}
      {top3[0] && (
        <div style={{ position: "absolute", left: PAD + w2 + gap, top: podiumBottom - h1 }}>
          <PodiumCard e={top3[0]} rank={1} w={w1} h={h1} />
        </div>
      )}
      {top3[2] && (
        <div style={{ position: "absolute", left: PAD + w2 + gap + w1 + gap, top: podiumBottom - h3 }}>
          <PodiumCard e={top3[2]} rank={3} w={w2} h={h3} />
        </div>
      )}

      {/* #4 to #6 */}
      {next3.length > 0 && (
        <SectionLabel top={rowLabelTop}>
          RISING ELITES · <Stars n={next3[0].n} size={20} />
        </SectionLabel>
      )}
      {next3.map((e, i) => (
        <div key={e.b.id} style={{ position: "absolute", left: PAD + i * (rowW + rowGap), top: rowTop }}>
          <RowCard e={e} rank={4 + i} w={rowW} h={rowH} />
        </div>
      ))}

      {/* everyone else */}
      <SectionLabel top={listLabelTop}>
        ALSO ELITE IN <GoldText>{mon}</GoldText>
      </SectionLabel>
      {Array.from({ length: slots }).map((_, i) => {
        const left = PAD + (i % cols) * (chipW + chipGap);
        const top = listTop + Math.floor(i / cols) * (chipH + 11);
        return (
          <div key={i} style={{ position: "absolute", left, top }}>
            {i < others.length ? <NameChip e={others[i]} w={chipW} h={chipH} /> : <OpenChip w={chipW} h={chipH} />}
          </div>
        );
      })}

      {/* footer */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
          fontFamily: LABEL,
          fontWeight: 700,
          fontSize: 24,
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

/** Tall card for the next builders after the podium (no rank number, owner Dec 3). */
export const RisingCard = ({ e, w, h }: { e: Entry; w: number; h: number }) => {
  const s = Math.min(w / 220, h / 260);
  const photoH = h * 0.7;
  return (
    <div style={{ position: "relative", width: w, height: h, borderRadius: 14, padding: 2, background: "linear-gradient(160deg, rgba(157,180,255,.9), rgba(41,98,255,.55) 45%, rgba(246,200,69,.7))", boxShadow: "0 10px 26px rgba(0,0,0,.6)" }}>
      <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 12, overflow: "hidden", background: "#000" }}>
        <Spotlight strength={0.45} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: "100%", overflow: "hidden", filter: "drop-shadow(-2px 0 5px rgba(150,190,255,.3))" }}>
          <FacePhoto b={e.b} head={Math.min(w * 0.18, h * 0.18)} eyeY={Math.max(photoH * 0.3, Math.min(w * 0.18, h * 0.18) * 1.5)} cx={w / 2} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: h * 0.5, background: "linear-gradient(180deg, transparent 0%, rgba(0,0,0,.88) 45%, #000 100%)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 14 * s, textAlign: "center", color: "#fff" }}>
          <div style={{ fontFamily: DISPLAY, fontSize: 40 * s, lineHeight: 1, letterSpacing: 0.5 }}>{e.b.first.toUpperCase()}</div>
          <div style={{ fontFamily: LABEL, fontWeight: 700, fontSize: 15 * s, letterSpacing: 3 * s, color: "#dfe6ff", margin: `${4 * s}px 0 ${8 * s}px` }}>{e.b.last.toUpperCase()}</div>
          <Stars n={e.n} size={22 * s} />
        </div>
      </div>
    </div>
  );
};

export const Label = ({ children, left, top, width }: { children: React.ReactNode; left: number; top: number; width: number }) => (
  <div style={{ position: "absolute", left, top, width, display: "flex", alignItems: "center", gap: 14, color: "#fff", fontFamily: LABEL, fontWeight: 700, fontSize: 24, letterSpacing: 5 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, whiteSpace: "nowrap" }}>{children}</div>
    <div style={{ flex: 1, height: 1.5, background: "linear-gradient(90deg, rgba(246,200,69,.7), transparent)" }} />
  </div>
);

/** Landscape 1920x1080 leaderboard (owner, Dec 3): podium on the left, rising builders + everyone else on the right. */
export const LeaderboardLandscape = ({ month, height = 1080 }: { month: string; height?: number }) => {
  const LW = 1920;
  const LH = height;
  const tall = LH >= 1200;
  const P = 56;
  const all = monthRanking(month);
  const top3 = all.slice(0, 3);
  const next3 = all.slice(3, 6);
  const others = all.slice(6);
  const mon = monthName(`${month}-01`);
  const totalDirects = all.reduce((t, x) => t + x.n, 0);

  const footerH = 64;
  // podium (left)
  const gap = 22;
  const w1 = tall ? 410 : 400;
  const w2 = tall ? 320 : 318;
  const podW = w1 + w2 * 2 + gap * 2;
  const podBottom = LH - footerH - 34;
  const h1 = tall ? 860 : 760;
  const h2 = tall ? 760 : 668;
  const h3 = tall ? 700 : 612;
  // right column
  const rx = P + podW + 54;
  const rw = LW - P - rx;
  const risingTop = 210;
  const cardGap = 18;
  const cardW = (rw - cardGap * 2) / 3;
  const cardH = tall ? 430 : 340;
  const listLabelTop = risingTop + 44 + cardH + 30;
  const listTop = listLabelTop + 44;
  const cols = 2;
  const chipGap = 14;
  const chipW = (rw - chipGap) / cols;
  const chipH = tall ? 62 : 50;
  const rowStep = (podBottom - listTop - chipH) / Math.max(1, Math.ceil((others.length + 1) / cols) - 1);

  return (
    <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
      <style>{fontFaces}</style>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 45% 60% at 28% 45%, rgba(41,98,255,.42), transparent 70%),
                       radial-gradient(ellipse 40% 50% at 80% 40%, rgba(13,54,217,.18), transparent 70%),
                       linear-gradient(180deg, #050b24 0%, ${INK} 60%, #000 100%)`,
        }}
      />

      {/* header */}
      <div style={{ position: "absolute", top: 34, left: P, right: P }}>
        <Img src={staticFile("logo.png")} style={{ position: "absolute", right: 0, top: 0, width: 150 }} />
        <div style={{ display: "flex", alignItems: "baseline", gap: 26 }}>
          <div style={{ fontFamily: DISPLAY, fontSize: 96, lineHeight: 1, color: "#fff", letterSpacing: 2, textShadow: "0 0 36px rgba(41,98,255,.55)" }}>
            <GoldText>{mon}</GoldText> LEADERBOARD
          </div>
          <div style={{ fontFamily: LABEL, fontWeight: 700, fontSize: 30, letterSpacing: 10, color: "#9db4ff" }}>ELITE BUILDERS</div>
        </div>
        <div style={{ fontFamily: LABEL, fontWeight: 600, fontSize: 21, letterSpacing: 4, color: "#9db4ff", marginTop: 8, display: "flex", alignItems: "center", gap: 10 }}>
          <Stars n={1} size={19} />= 1 DIRECT ·<Crown size={23} k={7} />= {CROWN_EVERY} DIRECTS · {all.length} BUILDERS · {totalDirects} DIRECTS
        </div>
      </div>

      {/* podium */}
      {top3[1] && (
        <div style={{ position: "absolute", left: P, top: podBottom - h2 }}>
          <PodiumCard e={top3[1]} rank={2} w={w2} h={h2} />
        </div>
      )}
      {top3[0] && (
        <div style={{ position: "absolute", left: P + w2 + gap, top: podBottom - h1 }}>
          <PodiumCard e={top3[0]} rank={1} w={w1} h={h1} />
        </div>
      )}
      {top3[2] && (
        <div style={{ position: "absolute", left: P + w2 + gap + w1 + gap, top: podBottom - h3 }}>
          <PodiumCard e={top3[2]} rank={3} w={w2} h={h3} />
        </div>
      )}

      {/* rising builders */}
      {next3.length > 0 && (
        <Label left={rx} top={risingTop} width={rw}>
          RISING ELITES · <Stars n={next3[0].n} size={20} />
        </Label>
      )}
      {next3.map((e, i) => (
        <div key={e.b.id} style={{ position: "absolute", left: rx + i * (cardW + cardGap), top: risingTop + 44 }}>
          <RisingCard e={e} w={cardW} h={cardH} />
        </div>
      ))}

      {/* everyone else */}
      <Label left={rx} top={listLabelTop} width={rw}>
        ALSO ELITE IN <GoldText>{mon}</GoldText>
      </Label>
      {Array.from({ length: others.length + 1 }).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: rx + (i % cols) * (chipW + chipGap), top: listTop + Math.floor(i / cols) * rowStep }}>
          {i < others.length ? <NameChip e={others[i]} w={chipW} h={chipH} /> : <OpenChip w={chipW} h={chipH} />}
        </div>
      ))}

      {/* footer */}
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
          fontSize: 26,
          letterSpacing: 5,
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
