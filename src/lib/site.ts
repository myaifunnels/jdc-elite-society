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
/**
 * Moving to a dedicated domain later:
 * 1. Add the new domain (and its www) in Render and DNS, and wait for the certificate.
 * 2. Put the new domain in `eliteLifeDomain`, and add "elitelife.coachjdc.org" and "www.<new domain>" below.
 * 3. Add the new domain to the host pattern at the bottom of src/proxy.ts if it does not start with "elitelife".
 * Old addresses then redirect page by page (308). Keep them for at least a year.
 */
export const eliteLifeOldDomains: readonly string[] = [];
export const eliteLifePath = "/elite-life";

/** On since Jan 2 2027: links go straight to the subdomain and coachjdc.org/elite-life redirects there. */
export const eliteLifeDomainLive = true;

export const eliteLifeUrl = eliteLifeDomainLive ? `https://${eliteLifeDomain}` : `${siteUrl}${eliteLifePath}`;
/** Link target for the Coach JDC pages. */
export const eliteLifeHref = eliteLifeDomainLive ? `https://${eliteLifeDomain}` : eliteLifePath;

export const eliteLifePages = ["/", "/society", "/builders", "/partners", "/brands", "/company", "/apply"] as const;

function hostnameOf(host?: string | null) {
  return (host ?? "").split(":")[0]?.toLowerCase() ?? "";
}

export function isEliteLifeHost(host?: string | null) {
  const hostname = hostnameOf(host);
  return hostname === eliteLifeDomain || hostname.startsWith("elitelife.") || isOldEliteLifeHost(hostname);
}

export function isOldEliteLifeHost(host?: string | null) {
  return eliteLifeOldDomains.includes(hostnameOf(host));
}

export function isCoachHost(host?: string | null) {
  const hostname = hostnameOf(host);
  return hostname === primaryDomain || hostname === `www.${primaryDomain}`;
}
