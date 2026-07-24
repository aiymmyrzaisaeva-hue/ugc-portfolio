import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/sections/hero";
import { TrustedBy } from "@/components/sections/trusted-by";
import { Analytics } from "@/components/sections/analytics";
import { VideoGrid } from "@/components/sections/video-grid";
import { Testimonials } from "@/components/sections/testimonials";
import { Services } from "@/components/sections/services";
import { FooterCta } from "@/components/sections/footer-cta";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <TrustedBy />
        <Analytics />
        <VideoGrid />
        <Testimonials />
        <Services />
      </main>
      <FooterCta />
    </>
  );
}
