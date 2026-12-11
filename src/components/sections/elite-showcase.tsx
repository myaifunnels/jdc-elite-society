import Link from "next/link";
import type { ReactNode } from "react";

import { ShowcaseMotion } from "@/components/sections/showcase-motion";

/*
 * JDC Elite Society showcase (Dec 2026, investor + brand partner meeting).
 * Every number here is real (Elite Builders roster / GHL, Dec 4 2026) or clearly marked as an example.
 * Never add returns, income promises or invented counts.
 */

// Official product thumbnails from the owner's Drive folder (Dec 11 2026), served from public/showcase/thumbs.
// Each thumbnail already carries its own title and line, so the card shows the thumbnail and keeps
// the text for screen readers. Partnership has no thumbnail yet and keeps the Higgsfield graphic (Dec 6).
const MEDIA = {
  community: "/showcase/thumbs/elite-society.webp",
  foundation: "/showcase/thumbs/foundation.webp",
  execution: "/showcase/thumbs/execution.webp",
  replays: "/showcase/thumbs/replays-app.webp",
  partnership: "/showcase/partnership-network.webp",
  coaching: "/showcase/thumbs/coaching.webp",
  marketplace: "/showcase/thumbs/marketplace.webp",
};

/* ---------------------------------------------------------------- backdrop */

/** Fixed, looping JDC Elite background: drifting cobalt aurora, a moving grid floor,
 * a referral network that lights up, rising stars and a slow chrome light sweep. */
export function EliteBackdrop() {
  return (
    <div className="sx-backdrop" aria-hidden="true">
      <div className="sx-aurora sx-aurora-a" />
      <div className="sx-aurora sx-aurora-b" />
      <div className="sx-aurora sx-aurora-c" />
      <div className="sx-sweep" />
      <div className="sx-floor" />
      <svg className="sx-network" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="sxNode" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#cfe0ff" />
            <stop offset="45%" stopColor="#2962ff" />
            <stop offset="100%" stopColor="#2962ff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g className="sx-net-lines">
          <path d="M120 620 L330 470 L560 540 L760 360 L980 430 L1110 250" />
          <path d="M330 470 L420 260 L640 180 L760 360" />
          <path d="M560 540 L600 700 L860 650 L980 430" />
          <path d="M420 260 L220 180 M640 180 L880 120 L1110 250" />
        </g>
        {[
          [120, 620], [330, 470], [560, 540], [760, 360], [980, 430], [1110, 250],
          [420, 260], [640, 180], [600, 700], [860, 650], [220, 180], [880, 120],
        ].map(([x, y], i) => (
          <circle key={`${x}-${y}`} className="sx-net-node" cx={x} cy={y} r="16" fill="url(#sxNode)" style={{ animationDelay: `${i * 0.7}s` }} />
        ))}
        <circle r="4" className="sx-net-pulse">
          <animateMotion dur="9s" repeatCount="indefinite" path="M120 620 L330 470 L560 540 L760 360 L980 430 L1110 250" />
        </circle>
        <circle r="4" className="sx-net-pulse">
          <animateMotion dur="7s" repeatCount="indefinite" begin="2s" path="M330 470 L420 260 L640 180 L760 360" />
        </circle>
        <circle r="4" className="sx-net-pulse">
          <animateMotion dur="8s" repeatCount="indefinite" begin="4s" path="M560 540 L600 700 L860 650 L980 430" />
        </circle>
      </svg>
      <div className="sx-stars sx-stars-1" />
      <div className="sx-stars sx-stars-2" />
      <div className="sx-vignette" />
    </div>
  );
}

/* ---------------------------------------------------------------- atoms */

function Star({ size = 22 }: { size?: number }) {
  return (
    <svg className="sx-star" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.6l2.9 6 6.5.8-4.8 4.5 1.2 6.5L12 17.3l-5.8 3.1 1.2-6.5L2.6 9.4l6.5-.8z" />
    </svg>
  );
}

function Crown({ size = 26 }: { size?: number }) {
  return (
    <svg className="sx-crown" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 7.5l4.6 4 4.4-6.8 4.4 6.8 4.6-4-1.8 10.5H4.8z" />
      <rect x="4.8" y="19" width="14.4" height="2.2" rx="0.8" />
    </svg>
  );
}

const ico = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  width: 26,
  height: 26,
  "aria-hidden": true,
};

const icons: Record<string, ReactNode> = {
  apply: (
    <svg {...ico}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M19 8v6M22 11h-6" />
    </svg>
  ),
  link: (
    <svg {...ico}>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <path d="M14 14h3v3M21 14v.01M14 21h7v-4" />
    </svg>
  ),
  share: (
    <svg {...ico}>
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
    </svg>
  ),
  verify: (
    <svg {...ico}>
      <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z" />
      <path d="m8.5 12 2.4 2.4 4.6-4.8" />
    </svg>
  ),
  paid: (
    <svg {...ico}>
      <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
      <path d="M2.5 10h19M6.5 15h4" />
    </svg>
  ),
  choose: (
    <svg {...ico}>
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <path d="M3 6h18M16 10a4 4 0 0 1-8 0" />
    </svg>
  ),
  promote: (
    <svg {...ico}>
      <path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
    </svg>
  ),
  fulfill: (
    <svg {...ico}>
      <path d="M21 8 12 3 3 8v8l9 5 9-5z" />
      <path d="M3 8l9 5 9-5M12 13v8" />
    </svg>
  ),
};

/* ---------------------------------------------------------------- proof strip */

export function ShowcaseProof() {
  const stats = [
    { count: 20, suffix: "", label: "Elite Builders", sub: "have brought in new members, all time" },
    { count: 35, suffix: "", label: "Elite directs", sub: "new members referred by builders" },
    { text: "FRI", label: "Every week", sub: "commissions released every Friday" },
    { text: "₱1,000", label: "Per Elite sale", sub: "commission to the builder who referred" },
  ];
  return (
    <section className="sx-section sx-proof" aria-label="JDC Elite Society so far">
      <div className="container-shell">
        <div className="sx-proof-grid">
          {stats.map((s, i) => (
            <div key={s.label} className="sx-proof-card" data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
              <p className="sx-proof-num">
                {"count" in s ? (
                  <span data-count={s.count}>{s.count}</span>
                ) : (
                  <span>{s.text}</span>
                )}
              </p>
              <p className="sx-proof-label">{s.label}</p>
              <p className="sx-proof-sub">{s.sub}</p>
            </div>
          ))}
        </div>
        <p className="sx-note">Source: JDC Elite Builders roster, October to November 2026 (as of December 4, 2026).</p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- products */

const products = [
  {
    tag: "Membership · ₱2,000",
    title: "JDC Elite Society",
    line: "Live trainings, replays and a private community, led by Coach JDC.",
    image: MEDIA.community,
    href: "https://society.coachjdc.org",
    thumb: true,
    wide: true,
  },
  {
    tag: "Mastermind · Session 1",
    title: "Foundation",
    line: "Decide what you stand for: standards, vision and the network-building foundation.",
    image: MEDIA.foundation,
    href: "/building",
    thumb: true,
  },
  {
    tag: "Mastermind · Session 2",
    title: "Execution",
    line: "Turn standards into momentum with the 6-Step Partner Growth System.",
    image: MEDIA.execution,
    href: "/building",
    thumb: true,
  },
  {
    tag: "Included · Lifetime",
    title: "Replays + mobile app",
    line: "Every session on the portal and the Android and iPhone app.",
    image: MEDIA.replays,
    href: "https://community.coachjdc.org",
    thumb: true,
  },
  {
    tag: "For Elite members",
    title: "JDC Partnership Program",
    line: "Share JDC with your own link and QR. Commissions released every Friday.",
    image: MEDIA.partnership,
    href: "/programs/jdc-partnership",
    banner: true,
  },
  {
    tag: "Coming soon",
    title: "Group & 1-on-1 Coaching",
    line: "Online and face-to-face coaching with Coach JDC.",
    image: MEDIA.coaching,
    href: "/programs/group-coaching",
    thumb: true,
  },
  {
    tag: "Coming next",
    title: "Elite Partner Marketplace",
    line: "Verified brands. Trained Elite Partners. JDC holds the money.",
    image: MEDIA.marketplace,
    href: "#marketplace",
    thumb: true,
  },
];

export function ShowcaseProducts() {
  return (
    <section className="sx-section sx-products" id="everything">
      <div className="container-shell">
        <div className="sx-head" data-reveal>
          <p className="jx-kicker">Everything we have built so far</p>
          <h2 className="jx-display jx-h2">
            <span className="jx-line">One society.</span>
            <span className="jx-line jx-accent">Every way to grow.</span>
          </h2>
          <p className="jx-lead">
            Training, community, a partnership program that already pays every Friday, and the marketplace we are
            building next.
          </p>
        </div>
        <div className="sx-product-grid">
          {products.map((p, i) => (
            <Link
              key={p.title}
              href={p.href}
              className={`sx-product pressable${"wide" in p && p.wide ? " is-wide" : ""}${"thumb" in p && p.thumb ? " is-thumb" : ""}${"banner" in p && p.banner ? " is-banner" : ""}`}
              data-reveal
              style={{ transitionDelay: `${(i % 3) * 60}ms` }}
            >
              <span className="sx-product-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt={p.title} loading="lazy" />
              </span>
              {/* thumbnails carry the same title + line, so the text stays for screen readers only */}
              <span className={"thumb" in p && p.thumb ? "sx-product-body sx-visually-hidden" : "sx-product-body"}>
                <span className="sx-chip">{p.tag}</span>
                <span className="sx-product-title">{p.title}</span>
                <span className="sx-product-line">{p.line}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- partnership program */

const partnerSteps = [
  { icon: "apply", title: "Apply to join", body: "Apply to become a JDC Elite Society member and an official JDC Partner." },
  { icon: "link", title: "Get your link + QR", body: "Your own referral link and QR code for every campaign." },
  { icon: "share", title: "Share JDC", body: "A friend joins JDC Elite Society through your link." },
  { icon: "verify", title: "JDC verifies", body: "We confirm the payment and approve your commission." },
  { icon: "paid", title: "Paid on Friday", body: "₱1,000 per Elite sale to your GCash, Maya or bank." },
];

export function PartnershipShowcase({ withCta = true }: { withCta?: boolean }) {
  return (
    <section className="sx-section sx-partner" id="partnership">
      <span className="sx-bigword" aria-hidden="true">Partner</span>
      <div className="container-shell">
        <div className="sx-head" data-reveal>
          <p className="jx-kicker">The JDC Partnership Program</p>
          <h2 className="jx-display jx-h2">
            <span className="jx-line">Become a member. Share JDC.</span>
            <span className="jx-line jx-accent">Get paid every Friday.</span>
          </h2>
          <p className="jx-lead">
            Apply to become a JDC Elite Society member, then earn ₱1,000 for every verified Elite sale through your link.
          </p>
        </div>

        {/* 5-step flow with a travelling light */}
        <ol className="sx-flow" data-reveal>
          <span className="sx-flow-rail" aria-hidden="true">
            <span className="sx-flow-light" />
          </span>
          {partnerSteps.map((step, i) => (
            <li key={step.title} className="sx-flow-step" style={{ ["--i" as string]: i }}>
              <span className="sx-flow-icon">{icons[step.icon]}</span>
              <span className="sx-flow-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="sx-partner-grid">
          {/* network: you + 5 directs = crown */}
          <div className="sx-panel sx-network-panel" data-reveal>
            <p className="sx-panel-kicker">Stars and crowns</p>
            <h3 className="sx-panel-title">1 direct = 1 star. 5 directs = a crown.</h3>
            <div className="sx-tree" aria-hidden="true">
              <svg viewBox="0 0 320 220" className="sx-tree-lines">
                {[
                  [160, 110, 50, 40],
                  [160, 110, 270, 40],
                  [160, 110, 30, 150],
                  [160, 110, 290, 150],
                  [160, 110, 160, 200],
                ].map(([x1, y1, x2, y2], i) => (
                  <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} style={{ ["--i" as string]: i }} />
                ))}
              </svg>
              <span className="sx-tree-you">
                <span className="sx-tree-crown">
                  <Crown size={30} />
                </span>
                YOU
              </span>
              {[
                { x: "15%", y: "18%" },
                { x: "85%", y: "18%" },
                { x: "9%", y: "68%" },
                { x: "91%", y: "68%" },
                { x: "50%", y: "91%" },
              ].map((pos, i) => (
                <span key={i} className="sx-tree-node" style={{ left: pos.x, top: pos.y, ["--i" as string]: i }}>
                  <Star size={18} />
                </span>
              ))}
            </div>
            <div className="sx-ranks">
              <span>
                <Star size={16} /> = 1 direct
              </span>
              <span>
                <Crown size={18} /> = 5 directs
              </span>
              <span>
                <Crown size={18} />
                <Star size={16} /> = 6 directs
              </span>
            </div>
          </div>

          {/* weekly payout cycle */}
          <div className="sx-panel sx-cycle-panel" data-reveal>
            <p className="sx-panel-kicker">The weekly rhythm</p>
            <h3 className="sx-panel-title">A payout members can count on.</h3>
            <div className="sx-week" aria-label="Sales from Friday 12:00 AM to Thursday 11:59 PM are released on Friday">
              {["FRI", "SAT", "SUN", "MON", "TUE", "WED", "THU"].map((d, i) => (
                <span key={d} className="sx-day" style={{ ["--i" as string]: i }}>
                  {d}
                </span>
              ))}
              <span className="sx-day sx-payday">
                <span>PAY</span>
                FRI
              </span>
            </div>
            <p className="sx-panel-body">
              Sales from Friday 12:00 AM to Thursday 11:59 PM (Manila time) are released together on Friday.
            </p>

            <div className="sx-mock" aria-label="Illustration of the partner dashboard">
              <div className="sx-mock-bar">
                <i />
                <i />
                <i />
                <span>coachjdc.org · Partner dashboard</span>
              </div>
              <div className="sx-mock-body">
                <p className="sx-mock-label">Next payout · Friday</p>
                <p className="sx-mock-amount">₱3,000.00</p>
                <p className="sx-mock-sub">3 approved Elite sales this week</p>
                <div className="sx-mock-rows">
                  <span>
                    JDC Elite Society <b>₱1,000</b> <em>Ready</em>
                  </span>
                  <span>
                    JDC Elite Society <b>₱1,000</b> <em>Ready</em>
                  </span>
                  <span>
                    JDC Elite Society <b>₱1,000</b> <em className="is-check">Being checked</em>
                  </span>
                </div>
              </div>
              <span className="sx-mock-tag">Sample screen</span>
            </div>
          </div>
        </div>

        {withCta ? (
          <div className="jx-actions sx-center" data-reveal>
            <Link href="/programs/jdc-partnership" className="jx-btn jx-btn-primary pressable">
              Become a JDC Partner
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- builders wall */

export function BuildersWall() {
  return (
    <section className="sx-section sx-wall" id="builders">
      <div className="container-shell sx-wall-grid">
        <div data-reveal>
          <p className="jx-kicker">Proof, not promises</p>
          <h2 className="jx-display jx-h2">
            <span className="jx-line">Real members.</span>
            <span className="jx-line jx-accent">Real commissions.</span>
          </h2>
          <p className="jx-lead">
            Since October 2026, 20 Elite Builders brought 35 new members into JDC Elite Society. Every one of
            them is celebrated in the community, and paid on Friday.
          </p>
          <ul className="sx-wall-list">
            <li>
              <b>November 2026:</b> 17 builders, 31 new Elite members
            </li>
            <li>
              <b>Top builder:</b> 6 directs (a crown and a star)
            </li>
            <li>
              <b>Every new builder</b> gets a welcome card and a place on the board
            </li>
          </ul>
          <p className="sx-note">Results vary. Commissions depend on real, verified sales.</p>
        </div>
        <div className="sx-wall-media" data-reveal>
          <video
            className="sx-wall-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/showcase/all-time-leaderboard.webp"
            aria-label="JDC Elite Builders all time leaderboard"
          >
            <source src="/showcase/all-time-leaderboard.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- marketplace (next) */

const loop = [
  { icon: "verify", title: "Verify", body: "JDC checks every brand", x: 0, y: -1 },
  { icon: "choose", title: "Choose", body: "Partners pick products", x: 0.951, y: -0.309 },
  { icon: "promote", title: "Promote", body: "With their own link and kit", x: 0.588, y: 0.809 },
  { icon: "fulfill", title: "Fulfill", body: "The brand ships the order", x: -0.588, y: 0.809 },
  { icon: "paid", title: "Earn", body: "Everyone paid on Friday", x: -0.951, y: -0.309 },
];

const samples = [
  { name: "Glow Serum", image: "/showcase/sample-serum.webp" },
  { name: "Barako Blend", image: "/showcase/sample-coffee.webp" },
  { name: "Website Service", image: "/showcase/sample-laptop.webp" },
];

export function MarketplaceShowcase() {
  return (
    <section className="sx-section sx-market" id="marketplace">
      <div className="container-shell">
        <div className="sx-head" data-reveal>
          <p className="jx-kicker">What we are building next</p>
          <h2 className="jx-display jx-h2">
            <span className="jx-line">The Elite Partner</span>
            <span className="jx-line jx-accent">Marketplace.</span>
          </h2>
          <p className="jx-lead">
            Verified brands list products. Trained Elite Partners promote them. JDC handles the money, like Shopee or
            TikTok Shop, but every brand is checked first and every seller is trained.
          </p>
        </div>

        <div className="sx-market-grid">
          {/* the loop */}
          <div className="sx-panel sx-loop-panel" data-reveal>
            <div className="sx-loop" aria-label="Verify, choose, promote, fulfill, earn">
              <svg viewBox="0 0 300 300" className="sx-loop-ring" aria-hidden="true">
                <circle cx="150" cy="150" r="118" />
                <circle cx="150" cy="150" r="118" className="sx-loop-run" />
              </svg>
              <span className="sx-loop-core">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/jdc-elite-society-logo-stacked.webp" alt="JDC Elite Society" />
              </span>
              {loop.map((s, i) => (
                <span
                  key={s.title}
                  className="sx-loop-step"
                  style={{ ["--i" as string]: i, ["--x" as string]: s.x, ["--y" as string]: s.y }}
                >
                  <span className="sx-loop-icon">{icons[s.icon]}</span>
                  <b>{s.title}</b>
                  <em>{s.body}</em>
                </span>
              ))}
            </div>
          </div>

          <div className="sx-market-side">
            {/* sample listings */}
            <div className="sx-panel" data-reveal>
              <p className="sx-panel-kicker">Sample listings</p>
              <div className="sx-listings">
                {samples.map((s) => (
                  <figure key={s.name} className="sx-listing">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.image} alt={`Sample product: ${s.name}`} loading="lazy" />
                    <figcaption>
                      <b>{s.name}</b>
                      <span className="sx-verified">
                        {icons.verify}
                        Verified brand
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
              <p className="sx-note">Concept images. Real brands are added after verification.</p>
            </div>

            {/* money flow */}
            <div className="sx-panel" data-reveal>
              <p className="sx-panel-kicker">Where the money goes · example</p>
              <h3 className="sx-panel-title">One ₱1,000 sale, start to finish.</h3>
              <p className="sx-panel-body">The buyer pays JDC ₱1,100 (₱1,000 item + ₱100 shipping).</p>
              <div className="sx-split" aria-hidden="true">
                <span className="sx-split-brand">₱850</span>
                <span className="sx-split-partner">₱150</span>
                <span className="sx-split-jdc">₱100</span>
              </div>
              <ul className="sx-split-legend">
                <li>
                  <i className="sx-dot-brand" /> <b>₱850</b> to the brand, shipping included, on Friday
                </li>
                <li>
                  <i className="sx-dot-partner" /> <b>₱150</b> to the Elite Partner who made the sale (15%)
                </li>
                <li>
                  <i className="sx-dot-jdc" /> <b>₱100</b> kept by JDC to run the marketplace (10%)
                </li>
              </ul>
              <p className="sx-note">Example only. JDC and partner rates are agreed per brand and per product.</p>
            </div>
          </div>
        </div>

        {/* membership */}
        <div className="sx-tiers" data-reveal>
          <div className="sx-tier">
            <span className="sx-chip">Regular</span>
            <p className="sx-tier-price">₱9,800</p>
            <p>a year · Elite Partner membership</p>
          </div>
          <div className="sx-tier is-featured">
            <span className="sx-chip">Founding members</span>
            <p className="sx-tier-price">₱6,800</p>
            <p>a year · for the first members</p>
          </div>
          <div className="sx-tier">
            <span className="sx-chip">Upgrade</span>
            <p className="sx-tier-price">₱4,800</p>
            <p>for current ₱2,000 Elite members</p>
          </div>
        </div>
        <p className="sx-note sx-center">Current Elite members test it first in a free beta.</p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- partner with us */

export function PartnerWithUs() {
  return (
    <section className="sx-section sx-invite" id="partner-with-us">
      <div className="container-shell">
        <div className="sx-head sx-center" data-reveal>
          <p className="jx-kicker">For brand partners and investors</p>
          <h2 className="jx-display jx-h2 sx-mx">
            <span className="jx-line">Grow with</span>
            <span className="jx-line jx-accent">JDC Elite Society.</span>
          </h2>
          <p className="jx-lead sx-mx">Trained Elite Partners, ready to promote your brand.</p>
        </div>
        <div className="sx-invite-grid">
          <div className="sx-panel sx-invite-card" data-reveal>
            <p className="sx-panel-kicker">Brand partners</p>
            <ul className="sx-ticks">
              <li>A Verified badge and your own store page</li>
              <li>Trained Elite Partners promoting your products</li>
              <li>Commission paid only on completed sales</li>
              <li>Buyers pay JDC first, you ship, you are paid every Friday after the 7-day return window</li>
            </ul>
          </div>
          <div className="sx-panel sx-invite-card" data-reveal>
            <p className="sx-panel-kicker">Investors</p>
            <ul className="sx-ticks">
              <li>Back the build and launch of the marketplace</li>
              <li>A proven community and weekly payout system to build on</li>
              <li>Terms set out in a separate written agreement</li>
            </ul>
          </div>
        </div>
        <div className="jx-actions sx-center" data-reveal>
          <Link href="/programs/jdc-partnership" className="jx-btn jx-btn-primary pressable">
            See the Partnership Program
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- full showcase */

export function EliteShowcase() {
  return (
    <div className="sx-wrap">
      <ShowcaseMotion />
      <ShowcaseProof />
      <ShowcaseProducts />
      <PartnershipShowcase />
      <BuildersWall />
      <MarketplaceShowcase />
      <PartnerWithUs />
    </div>
  );
}
