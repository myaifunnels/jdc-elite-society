// Renders one video composition to out/<id>.mp4. Usage: node render-video.mjs <id>
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";

const id = process.argv[2];
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const browserExecutable = process.env.REMOTION_CHROME || null;
const composition = await selectComposition({ serveUrl, id, browserExecutable });
fs.mkdirSync("out", { recursive: true });
await renderMedia({ serveUrl, composition, codec: "h264", crf: 18, outputLocation: `out/${id}.mp4`, browserExecutable });
console.log("rendered", `out/${id}.mp4`);
