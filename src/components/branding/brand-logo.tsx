"use client";

import { useState } from "react";

import { JdcWordmark } from "@/components/branding/jdc-wordmark";
import { cn } from "@/lib/utils";

/** The JDC Elite Society logo (chrome JDC, ELITE, SOCIETY lockup), self-hosted so it never breaks. */
export const ELITE_LOGO_SRC = "/brand/jdc-elite-society-logo-web.webp";

/**
 * The JDC Elite Society logo, used everywhere the site shows its brand (header, footer, dashboard,
 * sign-in). The same artwork reads on dark and light surfaces, so `onDark` only adds a class.
 */
export function BrandLogo({
  alt = "JDC Elite Society",
  onDark = false,
  compact = false,
  className,
}: {
  alt?: string;
  onDark?: boolean;
  compact?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) return <JdcWordmark compact={compact} />;

  return (
    <span className={cn("brand-logo", onDark && "is-on-dark", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="brand-logo-elite site-logo-image"
        src={ELITE_LOGO_SRC}
        alt={alt}
        width={640}
        height={201}
        onError={() => setFailed(true)}
      />
    </span>
  );
}
