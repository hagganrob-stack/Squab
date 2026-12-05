import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { MobileNav } from "@/components/layout/mobile-nav";
import { NotFoundContent } from "@/components/shared/not-found-content";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

/** Catches any unknown address, with the site's header and footer. */
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="min-h-[60vh]">
        <NotFoundContent />
      </main>
      <SiteFooter />
      <MobileNav />
    </>
  );
}
