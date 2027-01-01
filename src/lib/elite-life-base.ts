import { headers } from "next/headers";

import { eliteLifePath, isEliteLifeHost } from "@/lib/site";

/** Link prefix for Elite Life pages: none on the subdomain, `/elite-life` everywhere else. */
export async function getEliteLifeBase() {
  return isEliteLifeHost((await headers()).get("host")) ? "" : eliteLifePath;
}
