import { Composition, Still } from "remotion";
import { LOOP, LeaderboardTall } from "./LeaderboardTall";
import { Poster } from "./Poster";
import { MONTH_LIVE_FRAMES } from "./live";
import { MonthPoster } from "./MonthPoster";
import { YearPoster } from "./YearPoster";
import { ALL_TIME_LEADERBOARDS, LEADERBOARD_POSTERS, MONTH_POSTERS, PANEL_POSTERS, POSTERS, TOP_POSTERS, YEAR_POSTERS } from "./roster";
import { PanelPoster } from "./PanelPoster";
import { TopPoster } from "./TopPoster";
import { LeaderboardLandscape, LeaderboardPoster } from "./LeaderboardPoster";

export const Root = () => (
  <>
    {POSTERS.map((p) => (
      <Still key={p.id} id={p.id} component={Poster} width={1080} height={1350} defaultProps={{ date: p.date, builder: p.builder, chip: p.chip, spotlight: p.spotlight, xmas: p.xmas, monthStars: p.monthStars, fullMonth: p.fullMonth, final: p.final }} />
    ))}
    {MONTH_POSTERS.map((m) => (
      <Still key={m.id} id={m.id} component={MonthPoster} width={m.size?.[0] ?? 1080} height={m.size?.[1] ?? 1350} defaultProps={{ spec: m }} />
    ))}
    {MONTH_POSTERS.filter((m) => m.xmas).map((m) => (
      <Composition key={`${m.id}-live`} id={`${m.id}-live`} component={MonthPoster} width={m.size?.[0] ?? 1080} height={m.size?.[1] ?? 1350} fps={30} durationInFrames={MONTH_LIVE_FRAMES} defaultProps={{ spec: m, live: true }} />
    ))}
    {YEAR_POSTERS.map((m) => (
      <Still key={m.id} id={m.id} component={YearPoster} width={1280} height={1920} defaultProps={{ spec: m }} />
    ))}
    {YEAR_POSTERS.map((m) => (
      <Composition key={`${m.id}-live`} id={`${m.id}-live`} component={YearPoster} width={1280} height={1920} fps={30} durationInFrames={MONTH_LIVE_FRAMES} defaultProps={{ spec: m, live: true }} />
    ))}
    {TOP_POSTERS.map((m) => (
      <Still key={m.id} id={m.id} component={TopPoster} width={1080} height={1350} defaultProps={{ month: m.month, count: m.count }} />
    ))}
    {LEADERBOARD_POSTERS.map((m) => (
      <Still key={m.id} id={m.id} component={LeaderboardPoster} width={1080} height={1350} defaultProps={{ month: m.month }} />
    ))}
    {LEADERBOARD_POSTERS.map((m) => (
      <Still key={`${m.id}-landscape`} id={`${m.id}-landscape`} component={LeaderboardLandscape} width={1920} height={1080} defaultProps={{ month: m.month }} />
    ))}
    {LEADERBOARD_POSTERS.map((m) => (
      <Still key={`${m.id}-3x2`} id={`${m.id}-3x2`} component={LeaderboardLandscape} width={1920} height={1280} defaultProps={{ month: m.month, height: 1280 }} />
    ))}
    {LEADERBOARD_POSTERS.map((m) => (
      <Still key={`${m.id}-2x3`} id={`${m.id}-2x3`} component={LeaderboardTall} width={1280} height={1920} defaultProps={{ month: m.month, still: true }} />
    ))}
    {LEADERBOARD_POSTERS.map((m) => (
      <Composition key={`${m.id}-2x3-live`} id={`${m.id}-2x3-live`} component={LeaderboardTall} width={1280} height={1920} fps={30} durationInFrames={LOOP * 2} defaultProps={{ month: m.month, still: false }} />
    ))}
    {ALL_TIME_LEADERBOARDS.map((m) => (
      <Still key={`${m.id}-2x3`} id={`${m.id}-2x3`} component={LeaderboardTall} width={1280} height={1920} defaultProps={{ month: m.months[m.months.length - 1], months: m.months, title: m.title, footer: m.footer, still: true }} />
    ))}
    {ALL_TIME_LEADERBOARDS.map((m) => (
      <Composition key={`${m.id}-2x3-live`} id={`${m.id}-2x3-live`} component={LeaderboardTall} width={1280} height={1920} fps={30} durationInFrames={LOOP * 2} defaultProps={{ month: m.months[m.months.length - 1], months: m.months, title: m.title, footer: m.footer, still: false }} />
    ))}
    {PANEL_POSTERS.map((m) => (
      <Still key={m.id} id={m.id} component={PanelPoster} width={1080} height={1350} defaultProps={{ spec: m }} />
    ))}
    {PANEL_POSTERS.map((m) => (
      <Composition key={`${m.id}-live`} id={`${m.id}-live`} component={PanelPoster} width={1080} height={1350} fps={30} durationInFrames={MONTH_LIVE_FRAMES} defaultProps={{ spec: m, live: true }} />
    ))}
    {LEADERBOARD_POSTERS.map((m) => (
      <Composition key={`${m.id}-epic-live`} id={`${m.id}-epic-live`} component={LeaderboardTall} width={1280} height={1920} fps={30} durationInFrames={MONTH_LIVE_FRAMES} defaultProps={{ month: m.month, still: false, epic: true, footer: "YOUR NAME COULD BE ON THIS BOARD" }} />
    ))}
  </>
);
