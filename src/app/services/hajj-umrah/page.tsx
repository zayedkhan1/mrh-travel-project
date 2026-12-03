import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Bus,
  CheckCircle2,
  FileCheck2,
  Info,
  Plane,
} from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { ConsultationCTA } from "@/components/shared/ConsultationCTA";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { imageConfig } from "@/config/images";
import { faqsData } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Hajj & Umrah Guidance",
  description:
    "Respectful Hajj & Umrah travel coordination, documentation guidance, flight routing, and accommodation/transport support from MRH Global Travel.",
};

export default function HajjUmrahPage() {
  const hajjFaqs = faqsData.filter((f) => f.category === "Hajj & Umrah");

  return (
    <>
      <PageHero
        eyebrow="Sacred Pilgrimage Support"
        title="Hajj & Umrah Travel Consultancy"
        description="Attentive, organized preparation for Makkah and Madinah — assisting pilgrims and families with visa documentation, travel readiness, flight routing, and ground coordination."
        image={imageConfig.hajjUmrah.makkah}
        imageAlt="Masjid al-Haram in Makkah"
        islamicAccent
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Hajj & Umrah" },
        ]}
      >
        <div className="flex flex-wrap gap-3 pt-2">
          <Button asChild variant="gold" size="lg">
            <Link href="/apply?service=hajj-umrah">
              Request Pilgrimage Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline-light" size="lg">
            <Link href="/contact">Speak With Our Coordinator</Link>
          </Button>
        </div>
      </PageHero>

      {/* Makkah & Madinah Imagery + Hajj & Umrah Overviews */}
      <section className="islamic-pattern-bg bg-gold-pale/40 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="relative h-72 overflow-hidden rounded-3xl border border-gold/30 shadow-md sm:h-88">
              <Image
                src={imageConfig.hajjUmrah.makkah}
                alt="Masjid al-Haram in Makkah al-Mukarramah"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-widest text-gold-light">
                  Makkah al-Mukarramah
                </p>
                <p className="font-serif text-2xl font-bold">
                  Al-Masjid al-Haram
                </p>
              </div>
            </div>

            <div className="relative h-72 overflow-hidden rounded-3xl border border-gold/30 shadow-md sm:h-88">
              <Image
                src={imageConfig.hajjUmrah.madinah}
                alt="Al-Masjid an-Nabawi in Al-Madinah al-Munawwarah"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-widest text-gold-light">
                  Al-Madinah al-Munawwarah
                </p>
                <p className="font-serif text-2xl font-bold">
                  Al-Masjid an-Nabawi
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <Card className="border-t-4 border-t-gold">
              <CardContent className="p-7 space-y-4">
                <Badge variant="gold">Hajj Overview</Badge>
                <h2 className="text-2xl font-bold text-navy font-serif">
                  Hajj Preparation &amp; Coordination
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  Hajj requires timely registration, accurate identity records,
                  health readiness, and compliance with official government and
                  Ministry of Hajj and Umrah regulations. We help prospective
                  pilgrims organize required documentation early and understand
                  official seasonal steps clearly.
                </p>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>Passport validity &amp; NID / birth registration verification</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>Guidance on official registration timelines and health advisories</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>Pre-departure travel readiness checklist for families and elders</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-navy">
              <CardContent className="p-7 space-y-4">
                <Badge variant="default">Umrah Overview</Badge>
                <h2 className="text-2xl font-bold text-navy font-serif">
                  Umrah Travel &amp; Visa Assistance
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  Whether traveling individually, with elderly parents, or as a
                  family group, we coordinate Umrah visa documentation, flight
                  connections to Jeddah or Madinah, and comfortable stay-and-transfer
                  planning tailored to your preferred travel dates.
                </p>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                    <span>Umrah visa documentation &amp; biometric appointment support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                    <span>Flexible flight options via Dhaka to Jeddah or Madinah</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                    <span>Personalized itinerary guidance based on stay duration</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Travel Preparation, Visa, Accommodation & Transportation */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Comprehensive Care"
            title="How We Support Your Pilgrimage Logistics"
            description="Clear, respectful guidance across documentation, stays, and intercity transfers."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: FileCheck2,
                title: "Visa Assistance",
                text: "Guidance on passport validity (minimum 6 months), photographs, biometric requirements, and official Saudi visa procedures.",
              },
              {
                icon: Plane,
                title: "Travel Preparation",
                text: "Practical packing checklists, health & vaccination readiness reminders, and airport departure briefings.",
              },
              {
                icon: Building2,
                title: "Accommodation Support",
                text: "Assistance selecting suitable stays in Makkah and Madinah aligned with family comfort and proximity preferences.",
              },
              {
                icon: Bus,
                title: "Transportation Guidance",
                text: "Planning airport pickups and intercity travel between Jeddah, Makkah, and Madinah for smooth movement.",
              },
            ].map((card) => (
              <Card key={card.title} className="bg-surface/40">
                <CardContent className="p-6 space-y-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold-light">
                    <card.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-navy">{card.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {card.text}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-10 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-xs leading-relaxed text-slate-700">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <p>
              MRH Global Travel provides travel coordination and documentation
              guidance only. Visa approvals, seasonal Hajj quotas, and entry
              regulations are determined exclusively by Saudi authorities and
              relevant government agencies. Contact us directly for tailored
              consultation based on your travel dates.
            </p>
          </div>
        </div>
      </section>

      {/* Common Questions */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Hajj & Umrah FAQ"
            title="Common Questions From Pilgrims"
          />
          <div className="mt-10">
            <FaqAccordion items={hajjFaqs} />
          </div>
        </div>
      </section>

      <ConsultationCTA
        title="Plan Your Sacred Journey With Peace of Mind"
        description="Book a respectful, personalized consultation with our Hajj & Umrah coordination desk to review documentation and travel dates."
        primaryHref="/apply?service=hajj-umrah"
        primaryLabel="Book Pilgrimage Consultation"
      />
    </>
  );
}
