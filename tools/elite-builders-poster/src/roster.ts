/**
 * Dates come from GHL Affiliate Manager: each direct is the "Created At" of the builder's lead/customer
 * in the JDC ELITE SOCIETY PROMOTION (Customers tab). Stars = all their leads so far.
 *
 * Elite Builders roster. One star = 1 direct (a partner they referred into JDC Elite Society).
 *
 * Each "direct" entry is the day a builder got a direct. A builder's star count on a poster is the
 * number of their directs dated on or before that poster's day, so stars always show everything
 * they have so far.
 *
 * `photo` is a background-removed cutout in public/builders/ (make it with python rembg).
 * `face` marks where the face is in the cutout so every line-up tile shows the same head-and-shoulders
 * scale and height: cx = face centre x, eye = eye line y, chin = chin y — all as fractions of the cutout's WIDTH.
 * Measure them on the cutout (eye-to-chin is the scale, so all heads come out the same size).
 * Dec 31 (owner: everyone at the same scale): all chin values are also balanced for full head height
 * (hair to chin), so heads as well as faces match. Never hand-measure a chin; it comes out ~25% too small on the card.
 * Since Nov 30 every marker comes from one face detector (YuNet): eye line + centre from the eyes, chin = eye + 0.46 x face box height.
 * Leave `photo` out and the tile shows the builder's initials until a photo is added.
 */
export type Builder = {
  id: string;
  first: string;
  last: string;
  /** ISO dates (2026-11-07) of each direct, oldest first. The first one is the day they joined. */
  directs: string[];
  /** Date shown on their line-up tile, when it differs from their first direct. */
  since?: string;
  photo?: string;
  face?: { cx: number; eye: number; chin: number };
  /** Framing for the big builder-of-the-day cutout: scale of poster column height, x/y nudge; fade softens a cutout that ends at the waist. */
  hero?: { height: number; x: number; y: number; fade?: boolean };
};

export const ROSTER: Builder[] = [
  { id: "mark", first: "Mark", last: "Pigar", directs: ["2026-11-07"], photo: "builders/mark.png", face: { cx: 0.440, eye: 0.234, chin: 0.403 } },
  { id: "lucky", first: "Lucky", last: "Caigoy", directs: ["2026-10-30", "2026-11-09"], photo: "builders/lucky.png", face: { cx: 0.503, eye: 0.145, chin: 0.254 } },
  { id: "roy", first: "Roy", last: "Remulta", directs: ["2026-11-09", "2026-11-13", "2026-11-14"], photo: "builders/roy.png", face: { cx: 0.433, eye: 0.242, chin: 0.434 }, hero: { height: 0.82, x: 0, y: 60, fade: true } },
  {
    id: "amira",
    first: "Amira",
    last: "Estayani",
    directs: ["2026-11-10", "2026-11-14", "2026-11-17", "2026-11-27", "2026-11-30"],
    // Owner's new photo (Nov 30).
    photo: "builders/amira.png",
    face: { cx: 0.446, eye: 0.212, chin: 0.358 },
    hero: { height: 0.92, x: 0, y: 60, fade: true },
  },
  // Rad has 2 GHL partner accounts on one email (limluna214@): main radmichael1883 + radreyes9349 (GHL shows it as "Christian Ruiz", his lead's name).
  // Nov 20 "Try Rad this is shyn" = test (owner, Dec 3), not counted. Rhandy Reyes (Nov 23, rz28r@, relative) counted per owner Dec 3.
  // Nov 10: Kien Maverick Viray, Dilshad Omar (paid Nov 11). Nov 30: Vince Sangalang, Charisse Lim. Kien/Dilshad Nov 30 orders are repeats (owner, Dec 3: 4 stars).
  // Dec 3 (owner): Christian Ruiz counted as Rad's 6th direct (Nov 10 GCash ref 0047 107 891258; orders sit on Rad's own contact). radreyes9349 deactivated; all Elite commissions now on radmichael1883.
  { id: "rad", first: "Rad", last: "Reyes", directs: ["2026-11-10", "2026-11-10", "2026-11-10", "2026-11-23", "2026-11-30", "2026-11-30"], photo: "builders/rad.png", face: { cx: 0.510, eye: 0.298, chin: 0.490 } /* side view: cx is the head centre */ },
  { id: "lenie", first: "Lenie", last: "Del Rosario", directs: ["2026-11-11"], photo: "builders/lenie.png", face: { cx: 0.474, eye: 0.536, chin: 0.808 } },
  { id: "thoby", first: "Thoby", last: "Magtibay", directs: ["2026-11-13"], photo: "builders/thoby.png", face: { cx: 0.550, eye: 0.192, chin: 0.347 } },
  { id: "bernadette", first: "Bernadette", last: "Haguring", directs: ["2026-11-16"], photo: "builders/bernadette.png", face: { cx: 0.462, eye: 0.220, chin: 0.389 } },
  // No JDC Elite Society direct in GHL as of Nov 23 (he is Mark's direct), so he is left out of the line-up until one is recorded.
  { id: "malvin", first: "Malvin", last: "Pontecilla", directs: ["2026-11-14"], photo: "builders/malvin.png", face: { cx: 0.420, eye: 0.229, chin: 0.389 } },
  // Photo from the owner Dec 4 (selfie, cutout with rembg; face marker from YuNet).
  { id: "eva", first: "Eva", last: "Prieto", directs: ["2026-11-21", "2026-12-21"], photo: "builders/eva.png", face: { cx: 0.593, eye: 0.312, chin: 0.571 }, hero: { height: 1, x: 0, y: 0, fade: true } },
  // First direct Gorgonio Reambillo Jr. (payment recorded Nov 23).
  // Dec 3: Maria Socorro Duya (signup Dec 3 4:48 PM Manila, paid Dec 3).
  { id: "grace", first: "Grace", last: "Guatlo", directs: ["2026-11-22", "2026-12-03"], photo: "builders/grace.png", face: { cx: 0.521, eye: 0.281, chin: 0.435 }, hero: { height: 1, x: 0, y: 0, fade: true } },
  // First direct Rodulfo Escobido (Nov 23; owner said to treat it as approved).
  // October-only builders (order dates; payments were logged Nov 3). Photos from the owner, Nov 23.
  // Rodel Almeda (Oct 16) left off at the owner's request (Nov 23).
  { id: "jedh", first: "Jedh", last: "Marcus Mamangon", directs: ["2026-10-10"], photo: "builders/jedh.png", face: { cx: 0.570, eye: 0.115, chin: 0.217 } },
  { id: "francis", first: "Francis", last: "Joel Ishikawa Agor", directs: ["2026-10-16"], photo: "builders/francis.png", face: { cx: 0.413, eye: 0.267, chin: 0.445 } },
  // Dec 2: Jayson Carlos (signup Dec 2 6:21 PM Manila). Order carries Francis's am_id but he first came via daniel9286; owner moved it to Daniel (Dec 3).
  { id: "daniel", first: "Daniel", last: "Malicdem", directs: ["2026-10-19", "2026-12-02"], photo: "builders/daniel.png", face: { cx: 0.475, eye: 0.230, chin: 0.418 } },
  { id: "michelle", first: "Michelle", last: "Escobido", directs: ["2026-11-23"], photo: "builders/michelle.png", face: { cx: 0.518, eye: 0.166, chin: 0.275 } },
  // First direct Alfred Capuyan (Nov 24). Payment still in verification; owner said to treat it as approved for the card (Nov 24).
  { id: "randy", first: "Randy", last: "Dolorito", directs: ["2026-11-24", "2026-11-26", "2026-12-04", "2026-12-28"], photo: "builders/randy.png", face: { cx: 0.431, eye: 0.268, chin: 0.442 } },
  // First direct Michael Villalobos (order Nov 28, paid + approved Nov 28). No photo yet: initials only, no solo card.
  { id: "rowena", first: "Rowena", last: "Villalobos", directs: ["2026-11-28", "2026-12-05", "2026-12-05"], photo: "builders/rowena.png", face: { cx: 0.415, eye: 0.224, chin: 0.385 }, hero: { height: 0.72, x: 0, y: 150, fade: true } },
  // Richard Vhal Abalorio (GHL am_id richard6781). Directs Krizzia Faye Abalorio + Rey Alima (orders Nov 30, paid + approved Nov 30). Photo from the owner Dec 3.
  // Lucy Jaymie Gonzales (am_id lucyjaymie5087). First direct Liza Juaymah Valencia (signup Nov 30 10:47 PM, verified in 2K Buyers). Photo from the owner Dec 3 (2nd photo, close selfie).
  { id: "lucy", first: "Jaymie", last: "Gonzales", directs: ["2026-11-30"], photo: "builders/lucy.png", face: { cx: 0.468, eye: 0.355, chin: 0.616 }, hero: { height: 1, x: 0, y: 0, fade: true } },
  // Reynante Flores (floresreynante764@, am_id reynante3625): leads came via his Duplication Season link by mistake; owner Dec 3 moved them to Elite.
  { id: "reynante", first: "Reynante", last: "Flores", directs: ["2026-11-21", "2026-11-22", "2026-12-05"], photo: "builders/reynante.png", face: { cx: 0.478, eye: 0.252, chin: 0.335 }, hero: { height: 1, x: 0, y: 0, fade: true } },
  // Marilou Mendoza (am_id marilou2902). First Elite direct Antonio Mendoza (signup Dec 3 8:37 PM Manila, paid Dec 3). Photo from the owner Dec 4 (AI Connect portrait, cropped to her).
  { id: "marilou", first: "Marilou", last: "Mendoza", directs: ["2026-12-03"], photo: "builders/marilou.png", face: { cx: 0.350, eye: 0.291, chin: 0.487 }, hero: { height: 1, x: 0, y: 0, fade: true } },
  // Maria Violeta Elises (am_id maria2867): first Elite direct Joel Elises, Dec 5 (approved Dec 15). No photo yet = initials tile.
  { id: "mariavioleta", first: "Maria Violeta", last: "Elises", directs: ["2026-12-05"], photo: "builders/mariavioleta.png", face: { cx: 0.471, eye: 0.216, chin: 0.378 }, hero: { height: 1, x: 0, y: 0, fade: true } },
  // Dec 31 final list. Paid, commission not yet approved: Raynand (raynand3062, Dec 14), Bing (bingperezdetagle5659, Dec 19), Cynthia (cynthiagalvanavila6399, Dec 25).
  // Payment Verification leads count on the poster (owner, Dec 31): Randy Dec 28, Amy (amycablay6644) Dec 30, Marisyl (marisyl4530) Dec 30.
  { id: "raynand", first: "Raynand", last: "Dionido", directs: ["2026-12-14"], photo: "builders/raynand.png", face: { cx: 0.513, eye: 0.333, chin: 0.560 }, hero: { height: 1, x: 0, y: 0, fade: true } },
  { id: "bing", first: "Bing", last: "Perez De Tagle", directs: ["2026-12-19"], photo: "builders/bing.png", face: { cx: 0.597, eye: 0.185, chin: 0.315 }, hero: { height: 1, x: 0, y: 0, fade: true } },
  { id: "cynthia", first: "Cynthia", last: "Avila", directs: ["2026-12-25"], photo: "builders/cynthia.png", face: { cx: 0.467, eye: 0.254, chin: 0.439 }, hero: { height: 1, x: 0, y: 0, fade: true } },
  // The bow-tie photo first used for Amy is Moren Manalaysay (Amira, Dec 31), kept as builders/moren.png: face { cx: 0.384, eye: 0.201, chin: 0.349 }.
  { id: "amy", first: "Amy", last: "Cablay", directs: ["2026-12-30"] },
  // Elvira ← Marisyl Guro's own order (Dec 30, Payment Verification, no builder attached in GHL; confirmed by Daniel, Dec 31). Judylen Ballesteros = possible 2nd, no order yet.
  { id: "elvira", first: "Elvira", last: "Almodiel", directs: ["2026-12-30"], photo: "builders/elvira.png", face: { cx: 0.556, eye: 0.287, chin: 0.501 }, hero: { height: 1, x: 0, y: 0, fade: true } },
  { id: "marisyl", first: "Marisyl", last: "Guro", directs: ["2026-12-30"], photo: "builders/marisyl.png", face: { cx: 0.495, eye: 0.215, chin: 0.383 }, hero: { height: 1, x: 0, y: 0, fade: true } },
  { id: "richard", first: "Richard", last: "Abalorio", directs: ["2026-11-30", "2026-11-30"], photo: "builders/richard.png", face: { cx: 0.515, eye: 0.195, chin: 0.375 }, hero: { height: 0.92, x: 0, y: 60, fade: true } },
];

export const starsOn = (b: Builder, date: string) => b.directs.filter((d) => d <= date).length;
export const joinedBy = (b: Builder, date: string) => b.directs.length > 0 && b.directs[0] <= date;

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const MONTHS_LONG = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];
export const shortDate = (iso: string) => `${MONTHS[Number(iso.slice(5, 7)) - 1]} ${Number(iso.slice(8, 10))}`;
export const monthName = (iso: string) => MONTHS_LONG[Number(iso.slice(5, 7)) - 1];

/** One poster per builder-of-the-day. Add a line here, then `npm run render`. */
/** `chip` replaces the default "TODAY · NOV xx" label above the name (e.g. for a builder with no new direct that day). */
/** `spotlight` adds a soft light backdrop behind the builder of the day (owner, Nov 25). */
/** `xmas` = Christmas look (December cards); `monthStars` = stars count only the card month's directs. */
export type PosterSpec = { id: string; date: string; builder: string; chip?: string; spotlight?: boolean; xmas?: boolean; monthStars?: boolean; fullMonth?: boolean; final?: boolean };

const since = (id: string, date: string) => {
  const b = ROSTER.find((x) => x.id === id)!;
  return { id: `${date}-${id}`, date, builder: id, chip: `ELITE SINCE · ${shortDate(b.since ?? b.directs[0])}` };
};

export const POSTERS: PosterSpec[] = [
  { id: "2026-11-17-amira", date: "2026-11-17", builder: "amira" },
  // Nov 23 set: one card per builder with a photo, all showing today's line-up and stars.
  ...["amira", "rad", "mark", "lucky", "roy", "lenie", "thoby", "bernadette"].map((id) => since(id, "2026-11-23")),
  // New builders, Nov 23: Michelle's first direct is today; Grace's was Nov 22.
  { id: "2026-11-23-michelle", date: "2026-11-23", builder: "michelle" },
  since("grace", "2026-11-23"),
  { ...since("randy", "2026-11-24"), spotlight: true },
  since("roy", "2026-11-24"),
  { ...since("randy", "2026-11-27"), spotlight: true },
  // Amira's 4th November direct (order Nov 27, paid Nov 28). Owner: date the card Nov 27.
  { ...since("amira", "2026-11-27"), spotlight: true },
  // Amira's 5th November direct (paid + recorded in the Nov 30 nightly sync). Owner's new photo.
  { ...since("amira", "2026-11-30"), spotlight: true },
  // Rowena's first card: photo from the owner Nov 30. Dated by her lead's signup (Michael Villalobos, Nov 28) per owner (Dec 3).
  { ...since("rowena", "2026-11-28"), spotlight: true },
  // Richard's first card: 2 directs Nov 30, photo from the owner Dec 3 (owner: add him, then post).
  { ...since("richard", "2026-11-30"), spotlight: true },
  // Dec 3 combined post (owner): Rad at 4 November stars after his Nov 30 directs; Lucy's first card with her photo.
  { ...since("rad", "2026-11-30"), spotlight: true },
  { ...since("lucy", "2026-11-30"), spotlight: true },
  { ...since("reynante", "2026-11-22"), spotlight: true },
  // Eva's first card (owner, Dec 4): photo arrived; dated by her lead's signup (Nov 21).
  { ...since("eva", "2026-11-21"), spotlight: true },
  // December cards (owner, Dec 4): Christmas look, December directs only, dated by the lead's signup day.
  ...(
    [
      ["daniel", "2026-12-02"],
      ["grace", "2026-12-03"],
      ["marilou", "2026-12-03"],
      // Dec 15 (owner approved the held commissions): Randy ← Renelyn (Dec 4), Rowena ← Maria Roseth + Janette (Dec 5), Reynante ← Jhona (Dec 5).
      ["randy", "2026-12-04"],
      ["rowena", "2026-12-05"],
      ["reynante", "2026-12-05"],
    ] as const
    // Owner (Dec 15): the chip shows the December lead date, not the builder's first-ever direct.
  ).map(([id, date]) => ({ ...since(id, date), chip: `ELITE SINCE · ${shortDate(date)}`, spotlight: true, xmas: true, monthStars: true, fullMonth: true })),
  // Final November set (Jan 2 2027, for the website): same as the December set, with the month's final totals.
  ...ROSTER.filter((b) => b.photo && b.directs.some((d) => d.startsWith("2026-11"))).map((b) => {
    const date = b.directs.find((d) => d.startsWith("2026-11"))!;
    return { id: `2026-11-final-${b.id}`, date, builder: b.id, chip: `ELITE SINCE · ${shortDate(date)}`, spotlight: true, monthStars: true, fullMonth: true, final: true };
  }),
  // Final December set (owner, Dec 31): one card per December builder with a photo, matching the final month poster.
  ...ROSTER.filter((b) => b.photo && b.directs.some((d) => d.startsWith("2026-12"))).map((b) => {
    const date = b.directs.find((d) => d.startsWith("2026-12"))!;
    return { id: `2026-12-final-${b.id}`, date, builder: b.id, chip: `ELITE SINCE · ${shortDate(date)}`, spotlight: true, xmas: true, monthStars: true, fullMonth: true, final: true };
  }),
];

/**
 * Builders with a direct in any of `months` ("2026-11"), counting only those months' directs.
 * Most directs first; ties go to whoever reached that count first (earliest date of their last direct),
 * then to the earlier first direct. `exclude` drops builder ids.
 */
export const rankingFor = (months: string[], exclude: string[] = [], extra: Record<string, string[]> = {}) =>
  ROSTER.filter((b) => !exclude.includes(b.id))
    .map((b) => {
      const d = [...b.directs, ...(extra[b.id] ?? [])].sort().filter((x) => months.some((m) => x.startsWith(m)));
      return { b, n: d.length, first: d[0], reached: d[d.length - 1] };
    })
    .filter((x) => x.n > 0)
    .sort((x, y) => y.n - x.n || x.reached.localeCompare(y.reached) || x.first.localeCompare(y.first));
export const monthRanking = (month: string) => rankingFor([month]);

/**
 * Recap posters: every builder with a direct in `months`; stars = those months' directs.
 * `title`/`tag`/`range` override the header ("NOVEMBER" / "OF THE MONTH" / "2026").
 */
export type RecapSpec = { id: string; months: string[]; exclude?: string[]; title?: string; tag?: string; range?: string; /** Christmas look (December). */ xmas?: boolean; /** Directs shown on this poster only, not in ROSTER (awaiting the owner). */ extra?: Record<string, string[]>; /** Canvas, default 1080x1350. */ size?: [number, number]; /** Highlight exactly the first N of the ranking, numbered, instead of everyone tied for first. */ top?: number };
export const MONTH_POSTERS: RecapSpec[] = [
  { id: "2026-11-month", months: ["2026-11"] },
  { id: "2026-12-month", months: ["2026-12"], xmas: true },
  // Same poster plus 3 unpaid December orders outside the Payment Verification stage (awaiting the owner).
  { id: "2026-12-month-plus3", months: ["2026-12"], xmas: true, extra: { rowena: ["2026-12-19"], jedh: ["2026-12-24"], thoby: ["2026-12-04"] } },
  // Overall 2026 (owner, Dec 31): October + November + December in the look of the final December poster. 2:3, so 28 cards stay readable.
  { id: "2026-overall", months: ["2026-10", "2026-11", "2026-12"], title: "2026", tag: "OF THE YEAR", range: "OCT TO DEC", xmas: true, size: [1280, 1920], top: 3 },
  // All time = since the ₱2,000 Elite launch in October (owner, Nov 23). Includes the October builders (owner, Nov 23).
  { id: "all-time", months: ["2026-10", "2026-11"], title: "ALL TIME", tag: "SINCE OCTOBER", range: "2026" },
];
/**
 * Elite Builders of the Year (owner, Dec 31): magazine cover with reward levels: Top 1 (gold, centre), Top 2, Top 3,
 * then everyone by star level. `metals` = frames of #1, #2, #3 (owner picked gold, silver, bronze).
 */
export type Metal = "gold" | "silver" | "bronze";
export type YearSpec = { id: string; year: string; months: string[]; metals: [Metal, Metal, Metal] };
export const YEAR_POSTERS: YearSpec[] = [
  { id: "2026-year", year: "2026", months: ["2026-10", "2026-11", "2026-12"], metals: ["gold", "silver", "bronze"] },
];
/** Top-5-of-the-month posters (same ranking, first five). */
export const TOP_POSTERS: { id: string; month: string; count?: number }[] = [
  { id: "2026-11-top5", month: "2026-11" },
  // Owner (Dec 3): Top 6 for November (three builders tied on 2 directs; ties go to who reached it first).
  { id: "2026-11-top6", month: "2026-11", count: 6 },
];

/** Month leaderboard (owner, Dec 3): #1/#2/#3 podium, the next three in a row, everyone else listed. */
export const LEADERBOARD_POSTERS: { id: string; month: string }[] = [{ id: "2026-11-leaderboard", month: "2026-11" }];
/** All-time leaderboard (owner, Dec 4): every month except the current one (October + November), 2:3 + live MP4. */
export const ALL_TIME_LEADERBOARDS: { id: string; months: string[]; title: string; footer: string }[] = [
  { id: "all-time-leaderboard", months: ["2026-10", "2026-11"], title: "ALL TIME", footer: "YOUR NAME COULD BE ON THIS BOARD" },
];

/**
 * Panel posters (owner's "October Leaderboard" layout): one tall photo panel per builder, name plate below.
 * `photo` is a full photo in public/ (background kept); `fx`/`fy` = the face point as fractions of the photo,
 * `ar` = photo width/height, `fy`/`fc` = eye line and chin as fractions of the photo height.
 * Every photo is scaled so eye-to-chin is the same size, so all heads match. A transparent cutout gets the blue backdrop.
 */
export type PanelBuilder = { first: string; last: string; photo: string; ar: number; fx: number; fy: number; fc: number };
export type PanelSpec = { id: string; title: string; tag: string; year: string; builders: PanelBuilder[] };
export const PANEL_POSTERS: PanelSpec[] = [
  {
    id: "2026-10-month",
    title: "OCTOBER",
    tag: "ELITES OF THE MONTH",
    year: "2026",
    builders: [
      { first: "Daniel", last: "Malicdem", photo: "builders/photos/daniel.jpg", ar: 1, fx: 0.476, fy: 0.336, fc: 0.411 },
      { first: "Francis", last: "Agor", photo: "builders/photos/francis.jpg", ar: 1, fx: 0.483, fy: 0.255, fc: 0.416 },
      { first: "Jedh", last: "Mamangon", photo: "builders/photos/jedh.jpg", ar: 1, fx: 0.445, fy: 0.256, fc: 0.298 },
      { first: "Lucky", last: "Caigoy", photo: "builders/lucky.png", ar: 0.9175, fx: 0.496, fy: 0.138, fc: 0.238 },
    ],
  },
];
