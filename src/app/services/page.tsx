import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { ConsultationCTA } from "@/components/shared/ConsultationCTA";
import { imageConfig } from "@/config/images";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore MRH Global Travel services: Hajj & Umrah, Student Consultancy, Visit Visa, Work Visa, Air Ticketing, and Worldwide Visa Processing.",
};

export default function ServicesOverviewPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Offer"
        title="Six Specialized Travel & Consultancy Divisions"
        description="From sacred pilgrimage coordination and international education advisory to worldwide visa guidance and air ticketing inquiries — every service is delivered with transparency and care."
        image={imageConfig.hero.services}
        imageAlt="International airport and travel services"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Service Directory"
            title="Select a Service to Learn More"
            description="Review detailed checklists, guidance scope, and common questions for each of our six consultancy areas."
          />

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((service) => (
              <ServiceCard key={service.slug} service={service} showImage />
            ))}
          </div>

          <p className="mt-10 text-center text-xs leading-relaxed text-slate-500 max-w-3xl mx-auto">
            {siteConfig.disclaimers.visa}
          </p>
        </div>
      </section>

      <ConsultationCTA />
    </>
  );
}
