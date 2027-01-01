import Link from "next/link";
import type { ReactNode } from "react";

import { EliteMark } from "@/components/elite-life/logo";
import { pillars } from "@/data/elite-life";

/** The five pillars in orbit around the Elite Life star. Positions are in the CSS, by index. */
export function Orbit() {
  return (
    <div className="el-orbit">
      <svg viewBox="0 0 500 500" aria-hidden="true">
        <defs>
          <linearGradient id="orb" x1="0" y1="1" x2="1" y2="0">
            <stop stopColor="#0d36d9" />
            <stop offset=".6" stopColor="#5b8cff" />
            <stop offset="1" stopColor="#f5c542" />
          </linearGradient>
        </defs>
        {[18, 90, 162, 234, 306].map((deg) => (
          <line key={deg} x1="250" y1="160" x2="250" y2="62" transform={`rotate(${deg - 18} 250 250)`} />
        ))}
        <circle cx="250" cy="250" r="190" stroke="url(#orb)" className="el-orbit-ring" />
        <circle cx="250" cy="250" r="100" className="el-orbit-inner" />
        <g className="el-orbit-sat">
          <circle cx="250" cy="60" r="7" fill="#fff0b0" />
        </g>
      </svg>
      <EliteMark id="orbm" className="el-orbit-core" />
      <ul>
        {pillars.map((pillar) => (
          <li key={pillar.name}>{pillar.short}</li>
        ))}
      </ul>
    </div>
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
    <section className="el-section">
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
    <section className="el-closing">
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
