// Temporary hand-off for GHL course videos.
// GHL's "Import from Link" can't read Google Drive links, so this route streams an
// allow-listed Drive file as a plain .mp4 URL that GHL (and its editor) can import.
// Only the files listed below are served; it is not an open proxy.
export const dynamic = "force-dynamic";

const FILES: Record<string, string> = {
  // Monday Training: Coach Jayson Dela Cruz - THE ELITE SHIFT (Dec. 5, 2026)
  "the-elite-shift.mp4": "1ZJuzYqSswebmlFp5hpdgz1TQaOeAKlUZ",
};

const PASS_HEADERS = ["content-type", "content-length", "content-range", "accept-ranges", "last-modified", "etag"];

async function serve(request: Request, params: Promise<{ file: string }>, head: boolean) {
  const { file } = await params;
  const driveId = FILES[file];
  if (!driveId) return new Response("Not found", { status: 404 });

  const upstreamHeaders: Record<string, string> = {};
  const range = request.headers.get("range");
  if (range) upstreamHeaders.Range = range;

  const upstream = await fetch(
    `https://drive.usercontent.google.com/download?id=${driveId}&export=download&confirm=t`,
    { headers: upstreamHeaders, cache: "no-store" },
  );
  if (!upstream.ok && upstream.status !== 206) {
    return new Response("Upstream error", { status: 502 });
  }

  const headers = new Headers({
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Expose-Headers": "Content-Length, Content-Range, Accept-Ranges",
    "Content-Disposition": `inline; filename="${file}"`,
    "Cache-Control": "no-store",
  });
  for (const h of PASS_HEADERS) {
    const v = upstream.headers.get(h);
    if (v) headers.set(h, v);
  }
  headers.set("Content-Type", "video/mp4");
  if (!headers.has("accept-ranges")) headers.set("Accept-Ranges", "bytes");

  if (head) {
    await upstream.body?.cancel();
    return new Response(null, { status: upstream.status, headers });
  }
  return new Response(upstream.body, { status: upstream.status, headers });
}

export async function GET(request: Request, { params }: { params: Promise<{ file: string }> }) {
  return serve(request, params, false);
}

export async function HEAD(request: Request, { params }: { params: Promise<{ file: string }> }) {
  return serve(request, params, true);
}

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
      "Access-Control-Allow-Headers": "Range",
    },
  });
}
