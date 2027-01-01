export const primaryDomain = "coachjdc.org";
export const eliteDomain = "elite.coachjdc.org";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? `https://${primaryDomain}`
).replace(/\/$/, "");

export const eliteSiteUrl = (
  process.env.NEXT_PUBLIC_ELITE_SITE_URL ?? `https://${eliteDomain}`
).replace(/\/$/, "");

export function isEliteHost(host?: string | null) {
  const hostname = (host ?? "").split(":")[0]?.toLowerCase() ?? "";
  return hostname === eliteDomain || hostname.startsWith("elite.");
}

/**
 * Elite Life International lives in this same app under `/elite-life`. On its own host the proxy
 * serves those pages from the root, so visitors see `elitelife.coachjdc.org/brands`.
 */
export const eliteLifeDomain = "elitelife.coachjdc.org";
export const eliteLifePath = "/elite-life";

/** Flip to true once the DNS record and certificate for the subdomain work. Links on coachjdc.org then go
 * straight to the subdomain and `/elite-life/*` redirects there. */
export const eliteLifeDomainLive = false;

export const eliteLifeUrl = eliteLifeDomainLive ? `https://${eliteLifeDomain}` : `${siteUrl}${eliteLifePath}`;
/** Link target for the Coach JDC pages. */
export const eliteLifeHref = eliteLifeDomainLive ? `https://${eliteLifeDomain}` : eliteLifePath;

export const eliteLifePages = ["/", "/brands", "/partners", "/company", "/apply"] as const;

function hostnameOf(host?: string | null) {
  return (host ?? "").split(":")[0]?.toLowerCase() ?? "";
}

export function isEliteLifeHost(host?: string | null) {
  return hostnameOf(host).startsWith("elitelife.");
}

export function isCoachHost(host?: string | null) {
  const hostname = hostnameOf(host);
  return hostname === primaryDomain || hostname === `www.${primaryDomain}`;
}
