import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { ConsultationCTA } from "@/components/shared/ConsultationCTA";
import { FaqDirectory } from "@/components/faq/FaqDirectory";
import { imageConfig } from "@/config/images";
import { faqCategories, faqsData } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Searchable FAQs for Hajj & Umrah, Student Consultancy, Visit Visa, Work Visa, Air Ticketing, and Worldwide Visa Processing.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Help & Guidance"
        title="Frequently Asked Questions"
        description="Browse categorized answers across all six MRH Global Travel consultancy services."
        image={imageConfig.hero.services}
        imageAlt="Travel consultation guidance"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
      />

      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqDirectory faqs={faqsData} categories={faqCategories} />
        </div>
      </section>

      <ConsultationCTA />
    </>
  );
}
