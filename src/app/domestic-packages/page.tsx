import * as React from "react";
import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { ConsultationCTA } from "@/components/shared/ConsultationCTA";
import { PackageListingExplorer } from "@/components/bangladesh/PackageListingExplorer";
import { imageConfig } from "@/config/images";
import { siteConfig } from "@/config/site";
import { bangladeshPackagesData } from "@/data/bangladesh-packages";

export const metadata: Metadata = {
  title: "Domestic Tour Packages — Bangladesh Holidays",
  description:
    "Browse and filter Bangladesh tour packages by destination, budget, duration, group size, and travel style with MRH Global Travel.",
  openGraph: {
    title: "Bangladesh Domestic Tour Packages | MRH Global Travel",
    description:
      "Compare weekend getaways, hill adventures, family tours, and coastal escapes across Bangladesh.",
    images: [{ url: imageConfig.hero.domesticPackages }],
  },
};

export default function DomesticPackagesPage() {
  return (
    <>
      <PageHero
        eyebrow="Bangladesh Tour Directory"
        title="Domestic Tour Packages"
        description="Search by destination, filter by demo budget, duration, category, or group size, and submit an inquiry for any package."
        image={imageConfig.hero.domesticPackages}
        imageAlt="Scenic Bangladesh mountains and valleys"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Bangladesh Tours", href: "/bangladesh-tours" },
          { label: "Tour Packages" },
        ]}
      />

      <section className="bg-surface py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-slate-700">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <p>{siteConfig.disclaimers.domesticTour}</p>
          </div>

          <React.Suspense
            fallback={
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-80 animate-pulse rounded-2xl border border-slate-200 bg-white"
                  />
                ))}
              </div>
            }
          >
            <PackageListingExplorer packages={bangladeshPackagesData} />
          </React.Suspense>
        </div>
      </section>

      <ConsultationCTA
        title="Need a Custom Group or Corporate Bangladesh Tour?"
        description="Tell us your organization, family size, and preferred destination — we will tailor transport, stays, and itinerary options."
        primaryHref="/domestic-tours/book"
        primaryLabel="Request Custom Quote"
      />
    </>
  );
}
