import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileCheck2, Globe, Info } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { DestinationCard } from "@/components/shared/DestinationCard";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { ConsultationCTA } from "@/components/shared/ConsultationCTA";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { imageConfig } from "@/config/images";
import { destinationsData } from "@/data/destinations";
import { faqsData } from "@/data/faqs";
import { processStepsData } from "@/data/content";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Worldwide Visa Processing",
  description:
    "Comprehensive visa documentation guidance, category selection, and appointment support across global destinations.",
};

const visaCategories = [
  {
    title: "Tourist & Holiday Visas",
    desc: "Structured itinerary, hotel, and financial documentation guidance for leisure travelers.",
  },
  {
    title: "Family & Friends Visit Visas",
    desc: "Help organizing invitation letters, relationship proofs, and sponsor records.",
  },
  {
    title: "Business & Conference Visas",
    desc: "Support for trade fair invitations, corporate letters, and chamber records.",
  },
  {
    title: "Student & Academic Visas",
    desc: "Coordinated file checks for international university intakes worldwide.",
  },
  {
    title: "Work & Employment File Guidance",
    desc: "Document verification and attestation checklists for authorized permits.",
  },
  {
    title: "Transit & Medical Travel Visas",
    desc: "Guidance on airport transit requirements and hospital appointment documentation.",
  },
];

export default function WorldwideVisaProcessingPage() {
  const worldwideFaqs = faqsData.filter(
    (f) => f.category === "Worldwide Visa Processing"
  );

  return (
    <>
      <PageHero
        eyebrow="Global Visa Consultancy"
        title="Worldwide Visa Processing Guidance"
        description="End-to-end documentation checklists, application form review, and submission coordination for Asia, the Middle East, Europe, North America, and Oceania."
        image={imageConfig.services.visaProcessing}
        imageAlt="Passport and global visa documentation"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Worldwide Visa Processing" },
        ]}
      >
        <div className="flex flex-wrap gap-3 pt-2">
          <Button asChild variant="gold" size="lg">
            <Link href="/apply?service=visa-processing">
              Start Visa Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline-light" size="lg">
            <Link href="/destinations">Browse Destination Directory</Link>
          </Button>
        </div>
      </PageHero>

      {/* Visa Categories */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Visa Categories"
            title="Categories We Assist With"
            description="Clear file organization tailored to your specific purpose of travel."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visaCategories.map((cat) => (
              <Card key={cat.title} className="bg-surface/40">
                <CardContent className="p-6 space-y-2.5">
                  <Globe className="h-6 w-6 text-royal" />
                  <h3 className="text-base font-bold text-navy">{cat.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {cat.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Destination Country Grid */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Country Grid"
            title="Key Destinations Covered"
            description="Select a country to view visa categories and how our consultancy supports your application."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {destinationsData.map((dest) => (
              <DestinationCard
                key={dest.slug}
                destination={dest}
                showCategories
                ctaLabel="Learn More"
              />
            ))}
          </div>
        </div>
      </section>

      {/* General Documentation & Process */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid gap-8 lg:grid-cols-12">
            <Card className="lg:col-span-5 bg-navy text-white">
              <CardContent className="p-7 space-y-4">
                <Badge variant="darkGold">Preparation Standards</Badge>
                <h2 className="text-2xl font-bold">
                  General Documentation Guidance
                </h2>
                <ul className="space-y-3 text-sm text-slate-200">
                  {[
                    "Accurate passport validity & identity alignment checks",
                    "Consistent travel dates across itinerary, bookings & NOCs",
                    "Organized bank statements, tax records & sponsor letters",
                    "Clear cover letters explaining travel purpose and return ties",
                    "Online portal completion & VFS/embassy appointment guidance",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {processStepsData.map((step) => (
                <Card key={step.step} className="bg-surface/40">
                  <CardContent className="p-6 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy text-xs font-bold text-gold-light">
                        0{step.step}
                      </span>
                      <FileCheck2 className="h-4 w-4 text-royal" />
                    </div>
                    <h3 className="text-base font-bold text-navy">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600">{step.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-xs leading-relaxed text-slate-700">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <p>{siteConfig.disclaimers.visa}</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Visa Processing FAQ"
            title="Common Questions"
          />
          <div className="mt-10">
            <FaqAccordion items={worldwideFaqs} />
          </div>
        </div>
      </section>

      <ConsultationCTA
        title="Need Country-Specific Visa Guidance?"
        description="Share your destination and purpose of travel to receive a tailored documentation checklist."
        primaryHref="/apply?service=visa-processing"
        primaryLabel="Start Visa Consultation"
      />
    </>
  );
}
