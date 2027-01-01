import { NextRequest, NextResponse } from "next/server";

import {
  eliteLifeDomain,
  eliteLifeDomainLive,
  eliteLifePages,
  eliteLifePath,
  isCoachHost,
  isEliteHost,
  isEliteLifeHost,
  isOldEliteLifeHost,
  siteUrl,
} from "@/lib/site";

export function proxy(request: NextRequest) {
  const host = request.headers.get("host");

  if (isEliteLifeHost(host)) {
    return eliteLifeProxy(request, host ?? eliteLifeDomain);
  }

  const { pathname } = request.nextUrl;

  if (isEliteHost(host)) {
    if (pathname === "/" || pathname === "") {
      const url = request.nextUrl.clone();
      url.pathname = "/building";
      return NextResponse.rewrite(url);
    }

    if (pathname === "/thank-you") {
      const url = request.nextUrl.clone();
      url.pathname = "/building/payment-verification";
      return NextResponse.rewrite(url);
    }

    return NextResponse.next();
  }

  if (eliteLifeDomainLive && isCoachHost(host) && isUnder(pathname, eliteLifePath)) {
    const rest = pathname.slice(eliteLifePath.length) || "/";
    return NextResponse.redirect(`https://${eliteLifeDomain}${rest}${request.nextUrl.search}`, 308);
  }

  return NextResponse.next();
}

function isUnder(pathname: string, base: string) {
  return pathname === base || pathname.startsWith(`${base}/`);
}

/** elitelife.coachjdc.org: its own pages come from `/elite-life`, everything else belongs to coachjdc.org. */
function eliteLifeProxy(request: NextRequest, host: string) {
  const { pathname, search } = request.nextUrl;

  if (isOldEliteLifeHost(host)) {
    return NextResponse.redirect(`https://${eliteLifeDomain}${pathname}${search}`, 308);
  }

  if (isUnder(pathname, eliteLifePath)) {
    const proto = request.headers.get("x-forwarded-proto")?.split(",")[0] ?? request.nextUrl.protocol.replace(":", "");
    const rest = pathname.slice(eliteLifePath.length) || "/";
    return NextResponse.redirect(`${proto}://${host}${rest}${search}`, 308);
  }

  const isPage = (eliteLifePages as readonly string[]).includes(pathname);
  if (isPage || pathname === "/robots.txt" || pathname === "/sitemap.xml") {
    const url = request.nextUrl.clone();
    url.pathname = pathname === "/" ? eliteLifePath : `${eliteLifePath}${pathname}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.redirect(`${siteUrl}${pathname}${search}`, 307);
}

export const config = {
  matcher: [
    "/",
    "/thank-you",
    "/elite-life/:path*",
    // Every page path, but only on the Elite Life host. Files, images and API calls pass straight through.
    {
      source: "/((?!api/|_next/|.*\\.(?!txt$|xml$)[a-zA-Z0-9]+$).*)",
      has: [{ type: "host", value: "(www\\.)?elitelife.*" }],
    },
  ],
};
