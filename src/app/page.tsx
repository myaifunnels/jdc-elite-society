import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { HeroBillboard } from "@/components/sections/hero-billboard";
import { HomeSections } from "@/components/sections/home-sections";

export default function Home() {
  return (
    <div className="min-h-screen">
      <SiteHeader overlay />

      <main>
        <HeroBillboard />
        <HomeSections />
      </main>

      <SiteFooter />
    </div>
  );
}
