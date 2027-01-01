// Checks frames of a video composition: node frames.mjs <id> 0,100,...
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const browserExecutable = process.env.REMOTION_CHROME || null;
for (const id of process.argv[2].split(",")) { const composition = await selectComposition({ serveUrl, id, browserExecutable });
for (const frame of process.argv[3].split(",").map(Number)) await renderStill({ serveUrl, composition, frame, scale: 0.4, output: `out/f-${id}-${frame}.png`, browserExecutable }); }
