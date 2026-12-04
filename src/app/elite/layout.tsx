import type { Metadata } from "next";

import { mastermindSeo } from "@/lib/mastermind-seo";
import "./elite.css";

export const metadata: Metadata = mastermindSeo;

export default function EliteLayout({ children }: { children: React.ReactNode }) {
  return <div>{children}</div>;
}
