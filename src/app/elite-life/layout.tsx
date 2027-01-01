import type { Metadata } from "next";
import Link from "next/link";

import { EliteHeader } from "@/components/elite-life/header";
import { EliteLogo } from "@/components/elite-life/logo";
import { MotionControl } from "@/components/motion/motion-control";
import { disclaimer, eliteNav } from "@/data/elite-life";
import { getEliteLifeBase } from "@/lib/elite-life-base";
import { eliteLifeUrl } from "@/lib/site";
import "./elite-life.css";

const description =
  "Elite Life International connects brands with a trained Filipino sales community, backed by media, training, and systems.";

export const metadata: Metadata = {
  title: {
    default: "Elite Life International | Brand partnerships",
    template: "%s | Elite Life International",
  },
  description,
  alternates: { canonical: eliteLifeUrl },
  openGraph: {
    type: "website",
    url: eliteLifeUrl,
    siteName: "Elite Life International",
    images: [{ url: "/badges/elite-life/cover-1920x1080.png", width: 1920, height: 1080, alt: "Elite Life International" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: "#060b1f", colorScheme: "dark" };

export default async function EliteLifeLayout({ children }: { children: React.ReactNode }) {
  const base = await getEliteLifeBase();
  return (
    <div className="el-page">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <EliteHeader base={base} />
      <main id="main">{children}</main>
      <footer className="el-footer">
        <div className="el-shell">
          <div className="el-footer-grid">
            <div>
              <EliteLogo id="elf" />
              <p>One company. Five pillars. Built for long-term success.</p>
            </div>
            <nav aria-label="Footer">
              <ul>
                {eliteNav.map((item) => (
                  <li key={item.path}>
                    <Link href={`${base}${item.path}`}>{item.label}</Link>
                  </li>
                ))}
                <li>
                  <Link href={`${base}/apply`}>Apply</Link>
                </li>
              </ul>
            </nav>
            <ul>
              <li>
                <a href="mailto:team@mail.coachjdc.org">team@mail.coachjdc.org</a>
              </li>
              <li>
                <a href="tel:+639569448114">+63 956 944 8114</a>
              </li>
              <li>
                <a href="https://coachjdc.org">Coach JDC</a>
              </li>
            </ul>
          </div>
          <div className="el-footer-base">
            <MotionControl />
            <p>{disclaimer}</p>
            <p>
              © {new Date().getFullYear()} Elite Life International ·{" "}
              <a href="https://coachjdc.org/terms">Terms</a> · <a href="https://coachjdc.org/privacy">Privacy</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
