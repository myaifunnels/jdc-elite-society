import Link from "next/link";
import type { ReactNode } from "react";

import { EliteMark } from "@/components/elite-life/logo";
import { pillars } from "@/data/elite-life";

/** The five pillars in orbit around the Elite Life star. Each time the satellite reaches a pillar, its spoke carries
 * a light to the center. Positions are in the CSS, by index. */
export function Orbit() {
  return (
    <div className="el-orbit" data-loop>
      <svg viewBox="0 0 500 500" aria-hidden="true">
        <defs>
          <linearGradient id="orb" x1="0" y1="1" x2="1" y2="0">
            <stop stopColor="#0d36d9" />
            <stop offset=".6" stopColor="#5b8cff" />
            <stop offset="1" stopColor="#f5c542" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3, 4].map((index) => (
          <g key={index} transform={`rotate(${index * 72} 250 250)`} style={{ ["--i" as string]: index }}>
            <line x1="250" y1="150" x2="250" y2="62" />
            <circle cx="250" cy="82" r="5" className="el-orbit-packet" />
          </g>
        ))}
        <circle cx="250" cy="250" r="190" stroke="url(#orb)" className="el-orbit-ring" />
        <circle cx="250" cy="250" r="100" className="el-orbit-inner" />
        <circle cx="250" cy="250" r="100" className="el-orbit-pulse" />
        <g className="el-orbit-sat">
          <path d="M250 60 A190 190 0 0 0 138.3 96.3" />
          <circle cx="250" cy="60" r="8" />
        </g>
      </svg>
      <EliteMark id="orbm" className="el-orbit-core" />
      <ul>
        {pillars.map((pillar, index) => (
          <li key={pillar.name} style={{ ["--i" as string]: index }}>
            {pillar.short}
          </li>
        ))}
      </ul>
    </div>
  );
}

const partnerNodes = [70, 170, 270];
const customerNodes = [30, 86, 142, 198, 254, 310];

function Person({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 20})`}>
      <circle r="20" />
      <path d="M0 -3a5.5 5.5 0 1 0 0 -11a5.5 5.5 0 0 0 0 11ZM-10 11a10 10 0 0 1 20 0Z" />
    </g>
  );
}

/** One brand, a few trained partners, many customers. The light travels outward in the same order. */
export function Reach() {
  return (
    <figure className="el-reach" data-loop>
      <svg viewBox="0 0 520 340" role="img" aria-label="One brand connects to three trained partners, and each partner reaches two customers.">
        {partnerNodes.map((py, p) => (
          <g key={py}>
            <path className="el-reach-line" d={`M70 170 C160 170 160 ${py} 250 ${py}`} />
            <path className="el-reach-flow is-1" pathLength="100" d={`M70 170 C160 170 160 ${py} 250 ${py}`} />
            {customerNodes.slice(p * 2, p * 2 + 2).map((cy) => (
              <g key={cy}>
                <path className="el-reach-line" d={`M250 ${py} C350 ${py} 360 ${cy} 450 ${cy}`} />
                <path className="el-reach-flow is-2" pathLength="100" d={`M250 ${py} C350 ${py} 360 ${cy} 450 ${cy}`} />
              </g>
            ))}
          </g>
        ))}
        <g className="el-reach-brand">
          <rect x="30" y="130" width="80" height="80" rx="22" />
          <path d="M70 146C72 163 77 168 94 170C77 172 72 177 70 194C68 177 63 172 46 170C63 168 68 163 70 146Z" />
        </g>
        <g className="el-reach-partner">
          {partnerNodes.map((y) => (
            <Person key={y} x={250} y={y} r={27} />
          ))}
        </g>
        <g className="el-reach-customer">
          {customerNodes.map((y) => (
            <Person key={y} x={450} y={y} r={19} />
          ))}
        </g>
      </svg>
      <figcaption aria-hidden="true">
        <span>Your brand</span>
        <span>Trained partners</span>
        <span>Their customers</span>
      </figcaption>
    </figure>
  );
}

export function Intro({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="el-intro">
      <div className="el-shell">
        <h1 className="el-h1">{title}</h1>
        {children}
      </div>
    </section>
  );
}

export function Steps({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <ol className="el-steps">
      {items.map(([title, body]) => (
        <li key={title}>
          <h3>{title}</h3>
          <p>{body}</p>
        </li>
      ))}
    </ol>
  );
}

export function Questions({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <section id="questions" className="el-section">
      <div className="el-shell el-split">
        <h2 className="el-h2">Common questions</h2>
        <div className="el-faq">
          {items.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Closing({ title, body, href, cta }: { title: string; body: string; href: string; cta: string }) {
  return (
    <section className="el-closing" data-loop>
      <div className="el-shell">
        <EliteMark id="clm" className="el-closing-mark" />
        <h2 className="el-h2">{title}</h2>
        <p className="el-lead">{body}</p>
        <Link href={href} className="el-btn el-btn-gold">
          {cta}
        </Link>
      </div>
    </section>
  );
}
