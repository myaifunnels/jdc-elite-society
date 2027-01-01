import { eliteLifeDomain } from "@/lib/site";

export function GET() {
  return new Response(`User-Agent: *\nAllow: /\nDisallow: /api\n\nSitemap: https://${eliteLifeDomain}/sitemap.xml\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
