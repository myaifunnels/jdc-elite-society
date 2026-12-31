# Elite Builders poster

Daily "Elite Builders" poster for the JDC Elite Society FB Page and Community: 1080x1350 (4:5) PNG stills made with Remotion.
One star = 1 direct (a partner the builder referred).

## Make a new poster

1. Put the builder's photo through background removal (`pip install "rembg[cpu]"`, then
   `rembg i -m isnet-general-use photo.jpg public/builders/<id>.png`) and crop it to the person.
2. In `src/roster.ts`:
   - new builder: add them to `ROSTER` with their first direct date in `directs`;
   - existing builder with another direct: add the new date to their `directs` (stars always show the total so far).
   - add a line to `POSTERS`: `{ id: "2026-11-18-name", date: "2026-11-18", builder: "name" }`.
3. `npm install` once, then `npm run render` (or `npm run render -- <poster id>`). Output goes to `out/`.
   `npm run studio` opens a live preview for tuning.

The line-up shows everyone who had joined by the poster's day, newest first, and never anyone from a later day.
Line-up faces are drawn at one shared scale and height (HEAD, EYE_Y in `Poster.tsx`), centred, from each cutout's `face` marker in `roster.ts`
(face centre x, eye line y, chin y — fractions of the cutout width). If one face looks off, fix its marker, not the scale.
Cutouts keep the full body (no baked-in bottom fade); `Tile` runs the body behind the name with a soft eased fade (owner, Dec 31).
Builders without a `photo` show their initials until a cutout is added.

## Design rules

Brand: JDC cobalt #2962ff, deep #0d36d9, near-black #010309, gold gradient #fff0b0 > #f6c845 > #b8860b.
Fonts: Anton (Impact-style, names and headline) and Barlow Condensed (labels), bundled in `public/fonts`.
Builder of the day on the left: cutout drawn at one body size for everyone from its `face` marker (HERO_HEAD, HERO_EYE in `Poster.tsx`; owner, Nov 30), no border, cinematic navy-to-black gradient with soft cobalt glow, sheen, vignette and grain;
studio light on the person (warm key, cool rim), never a blue glow on them. "TODAY · NOV xx" chip above the name, gold stars = directs.
Right side "THE ELITE LINE-UP": PanelTile (owner, Nov 30): blue spotlight panels like the featured builder, date chip above the name, name, stars; the grid adds columns as it grows.
Open "+ YOUR NAME COULD BE HERE" slots fill the last row; totals block below. Effects never touch faces. Text stays high contrast.

## Caption format

Post title, then a caps headline with emoji, congratulate by FULL name, a short line on referring partners, the "⭐ = 1 direct" line,
CTA "Refer a partner today with your referral link.", and exactly 3 hashtags: #JDCEliteSociety #EliteBuilders #ReferAPartner

## Month posters

`MONTH_POSTERS` in `src/roster.ts` renders "<Month> Elite Builders of the Month" (everyone with a direct that month) and `TOP_POSTERS`
renders the month's Top 5 (#1 hero, #2-#5 tiles). Both count that month's directs only; ranking is in `monthRanking`
(most directs, ties to whoever reached that count first). `npm run render -- 2026-11-month` / `2026-11-top5`.
