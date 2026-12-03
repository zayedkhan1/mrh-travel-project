import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { DestinationsDirectory } from "@/components/destinations/DestinationsDirectory";
import { ConsultationCTA } from "@/components/shared/ConsultationCTA";
import { imageConfig } from "@/config/images";
import { siteConfig } from "@/config/site";
import { destinationsData } from "@/data/destinations";

export const metadata: Metadata = {
  title: "Destinations",
  description:
    "Explore popular international travel, study, pilgrimage, and visit destinations guided by MRH Global Travel.",
};

export default function DestinationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Global Destinations"
        title="Explore Worldwide Travel & Study Destinations"
        description="Search our featured destination directory to review visa categories, key cities, and how MRH Global Travel assists with your preparation."
        image={imageConfig.hero.destinations}
        imageAlt="World travel destination landmarks"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Destinations" }]}
      />

      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <DestinationsDirectory destinations={destinationsData} />

          <div className="rounded-2xl border border-slate-200 bg-white p-5 text-xs leading-relaxed text-slate-600">
            <span className="font-semibold text-navy">Important Notice: </span>
            {siteConfig.disclaimers.visa}
          </div>
        </div>
      </section>

      <ConsultationCTA />
    </>
  );
}
