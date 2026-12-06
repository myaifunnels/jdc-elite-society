import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { EliteBackdrop, EliteShowcase } from "@/components/sections/elite-showcase";
import { HeroBillboard } from "@/components/sections/hero-billboard";
import { HomeSections } from "@/components/sections/home-sections";

export default function Home() {
  return (
    <div className="min-h-screen sx-page">
      <EliteBackdrop />
      <SiteHeader overlay />

      <main>
        <HeroBillboard />
        <EliteShowcase />
        <HomeSections />
      </main>

      <SiteFooter />
    </div>
  );
}
