import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileCheck2, Globe, Info } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { DestinationCard } from "@/components/shared/DestinationCard";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { ConsultationCTA } from "@/components/shared/ConsultationCTA";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { imageConfig } from "@/config/images";
import { destinationsData } from "@/data/destinations";
import { faqsData } from "@/data/faqs";
import { processStepsData } from "@/data/content";

export const metadata: Metadata = {
  title: "Visit Visa Assistance",
  description:
    "Professional tourist and family visit visa guidance, document verification, and application support from MRH Global Travel.",
};

const documentCategories = [
  {
    title: "Identity & Travel Records",
    items: [
      "Valid passport with sufficient blank pages and remaining validity",
      "Completed visa application forms & recent compliant photographs",
      "Previous travel history / old passports (if applicable)",
    ],
  },
  {
    title: "Purpose & Accommodation Proof",
    items: [
      "Day-by-day travel itinerary or family visit invitation letter",
      "Hotel booking confirmations or host residence proof",
      "Return flight reservation plan and travel medical insurance",
    ],
  },
  {
    title: "Financial & Home-Tie Evidence",
    items: [
      "Personal or sponsor bank statements and solvency records",
      "Employment NOC, leave approval, or business trade license",
      "Tax return certificates (TIN/acknowledgment) and asset/family proofs",
    ],
  },
];

export default function VisitVisaPage() {
  const visitDestinations = destinationsData.filter((d) =>
    ["united-kingdom", "united-states", "canada", "italy"].includes(d.slug)
  );
  const visitFaqs = faqsData.filter((f) => f.category === "Visit Visa");

  return (
    <>
      <PageHero
        eyebrow="Tourism & Family Visits"
        title="Visit Visa Consultancy & File Guidance"
        description="Accurate, well-organized documentation support for travelers visiting family, attending events, or exploring international destinations."
        image={imageConfig.services.visitVisa}
        imageAlt="Passport and international travel route planning"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Visit Visa" },
        ]}
      >
        <div className="flex flex-wrap gap-3 pt-2">
          <Button asChild variant="gold" size="lg">
            <Link href="/apply?service=visit-visa">
              Start Visit Visa Inquiry
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline-light" size="lg">
            <Link href="/contact">Contact Visa Desk</Link>
          </Button>
        </div>
      </PageHero>

      {/* Popular Destinations */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Featured Countries"
            title="Popular Visit Visa Destinations"
            description="Explore popular tourist and family visit destinations guided by our team."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visitDestinations.map((dest) => (
              <DestinationCard key={dest.slug} destination={dest} ctaLabel="Explore" />
            ))}
          </div>
        </div>
      </section>

      {/* Required Document Guidance */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            eyebrow="Documentation Checklist"
            title="General Visit Visa Document Guidance"
            description="Exact document rules vary by embassy, but most visit visa files are built around these three core pillars."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {documentCategories.map((cat) => (
              <Card key={cat.title} className="bg-surface/40">
                <CardContent className="p-6 space-y-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold-light">
                    <FileCheck2 className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-navy">{cat.title}</h3>
                  <ul className="space-y-2.5 text-sm text-slate-600">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Authority Notice */}
          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-sm leading-relaxed text-slate-700">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <p>
              <span className="font-bold text-navy">Important Notice: </span>
              Document requirements, interview requests, processing times, and
              final visa decisions depend entirely on the destination
              country&apos;s embassy, consulate, or immigration authorities. MRH
              Global Travel assists with file preparation and does not guarantee
              visa issuance.
            </p>
          </div>
        </div>
      </section>

      {/* General Application Process & Consultation */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How It Works"
            title="General Visit Visa Application Process"
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processStepsData.map((step) => (
              <Card key={step.step}>
                <CardContent className="p-6 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-royal text-xs font-bold text-white">
                      0{step.step}
                    </span>
                    <Globe className="h-4 w-4 text-gold" />
                  </div>
                  <h3 className="text-base font-bold text-navy">{step.title}</h3>
                  <p className="text-sm text-slate-600">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Visit Visa FAQ"
            title="Common Questions"
          />
          <div className="mt-10">
            <FaqAccordion items={visitFaqs} />
          </div>
        </div>
      </section>

      <ConsultationCTA
        title="Planning an Upcoming Trip or Family Visit?"
        description="Submit your destination and intended travel dates to receive a clear visit visa document review."
        primaryHref="/apply?service=visit-visa"
        primaryLabel="Request Visit Visa Guidance"
      />
    </>
  );
}
