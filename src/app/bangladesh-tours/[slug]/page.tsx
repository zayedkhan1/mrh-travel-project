import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Building2,
  Bus,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  Info,
  MapPin,
  Wallet,
} from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DomesticPackageCard } from "@/components/bangladesh/DomesticPackageCard";
import { DomesticDestinationCard } from "@/components/bangladesh/DomesticDestinationCard";
import {
  bangladeshDestinationsData,
  getBangladeshDestinationBySlug,
} from "@/data/bangladesh-destinations";
import { getPackagesByDestinationSlug } from "@/data/bangladesh-packages";
import { siteConfig } from "@/config/site";

export async function generateStaticParams() {
  return bangladeshDestinationsData.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dest = getBangladeshDestinationBySlug(slug);
  if (!dest) {
    return { title: "Destination Not Found" };
  }
  return {
    title: `${dest.name}, ${dest.district} — Bangladesh Tour Guide`,
    description: dest.shortDescription,
    openGraph: {
      title: `${dest.name} Travel Guide & Packages | MRH Global Travel`,
      description: dest.shortDescription,
      images: [{ url: dest.coverImage }],
    },
  };
}

export default async function BangladeshDestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dest = getBangladeshDestinationBySlug(slug);

  if (!dest) {
    notFound();
  }

  const matchingPackages = getPackagesByDestinationSlug(dest.slug);
  const relatedDestinations = bangladeshDestinationsData
    .filter((d) => d.slug !== dest.slug)
    .sort((a, b) => (a.region === dest.region ? -1 : b.region === dest.region ? 1 : 0))
    .slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: dest.name,
    description: dest.description,
    image: dest.coverImage,
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: `${dest.district}, ${dest.region}, Bangladesh`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1 & 2. Large Hero Image + Destination Name & Location */}
      <PageHero
        eyebrow={`${dest.district} • ${dest.region}`}
        title={dest.name}
        description={dest.shortDescription}
        image={dest.coverImage}
        imageAlt={dest.coverAlt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Bangladesh Tours", href: "/bangladesh-tours" },
          { label: dest.name },
        ]}
      >
        <div className="flex flex-wrap gap-3 pt-2">
          <Button asChild variant="gold" size="lg">
            <Link href={`/domestic-tours/book?destination=${dest.slug}`}>
              Book {dest.name} Inquiry
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline-light" size="lg">
            <Link href={`/domestic-packages?destination=${dest.slug}`}>
              Browse Packages
            </Link>
          </Button>
        </div>
      </PageHero>

      <section className="bg-surface py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          {/* 3. Image Gallery */}
          <div className="grid gap-4 md:grid-cols-3">
            {dest.gallery.map((img, idx) => (
              <div
                key={`${img}-${idx}`}
                className="relative h-60 overflow-hidden rounded-2xl border border-slate-200 bg-navy shadow-sm"
              >
                <Image
                  src={img}
                  alt={`${dest.name} scenic gallery view ${idx + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          {/* Key Quick Facts Bar (6, 8, 9) */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="p-5 space-y-1.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-royal">
                  <MapPin className="h-3.5 w-3.5" /> Location
                </span>
                <p className="text-sm font-bold text-navy">
                  {dest.district}, {dest.region}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5 space-y-1.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-royal">
                  <Calendar className="h-3.5 w-3.5" /> Best Time to Visit
                </span>
                <p className="text-sm font-bold text-navy">
                  {dest.bestTimeToVisit}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5 space-y-1.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-royal">
                  <Clock className="h-3.5 w-3.5" /> Recommended Duration
                </span>
                <p className="text-sm font-bold text-navy">
                  {dest.recommendedDuration}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5 space-y-1.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-royal">
                  <Wallet className="h-3.5 w-3.5" /> Estimated Budget
                </span>
                <p className="text-sm font-bold text-navy">
                  {dest.estimatedBudget}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* 4, 5, 7. Overview, Top Attractions & Travel Tips */}
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <Card>
                <CardContent className="p-7 space-y-4">
                  <Badge variant="gold">Destination Overview</Badge>
                  <h2 className="text-2xl font-bold text-navy">
                    Exploring {dest.name}
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                    {dest.description}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-7 space-y-4">
                  <h2 className="flex items-center gap-2 text-xl font-bold text-navy">
                    <Compass className="h-5 w-5 text-royal" />
                    Top Tourist Attractions
                  </h2>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {dest.attractions.map((spot) => (
                      <li
                        key={spot}
                        className="flex items-start gap-2.5 rounded-xl bg-surface p-3 text-sm font-medium text-navy"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                        <span>{spot}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* 7, 10, 11. Travel Tips, Transportation & Accommodation */}
            <div className="space-y-6 lg:col-span-5">
              <Card>
                <CardContent className="p-6 space-y-3">
                  <h3 className="flex items-center gap-2 text-base font-bold text-navy">
                    <Bus className="h-5 w-5 text-royal" />
                    Transportation Information
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {dest.transportationInfo}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 space-y-3">
                  <h3 className="flex items-center gap-2 text-base font-bold text-navy">
                    <Building2 className="h-5 w-5 text-royal" />
                    Accommodation Information
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {dest.accommodationInfo}
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-navy text-white">
                <CardContent className="p-6 space-y-3">
                  <h3 className="text-base font-bold text-gold-light">
                    Helpful Travel Tips
                  </h3>
                  <ul className="space-y-2 text-sm text-slate-200">
                    {dest.travelTips.map((tip) => (
                      <li key={tip} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* 12. Available Tour Packages */}
          <div className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeading
                align="left"
                eyebrow="Sample Packages"
                title={`Available Tours for ${dest.name}`}
                description={
                  matchingPackages.length > 0
                    ? "Select a demo itinerary below or request a customized group schedule."
                    : "Custom private or group tours to this destination can be arranged upon inquiry."
                }
              />
              <Button asChild variant="gold" className="shrink-0">
                <Link href={`/domestic-tours/book?destination=${dest.slug}`}>
                  Custom Tour Inquiry
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            {matchingPackages.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {matchingPackages.map((pkg) => (
                  <DomesticPackageCard key={pkg.id} pkg={pkg} />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-8 text-center space-y-3">
                  <p className="text-base font-bold text-navy">
                    Custom Itinerary Available for {dest.name}
                  </p>
                  <p className="mx-auto max-w-xl text-sm text-slate-600">
                    Tell us your preferred dates and group size — our domestic
                    tour coordinators will prepare a custom route covering{" "}
                    {dest.name} and nearby attractions.
                  </p>
                  <Button asChild variant="royal">
                    <Link href={`/domestic-tours/book?destination=${dest.slug}`}>
                      Request Custom {dest.name} Quote
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Destination-Specific FAQ */}
          {dest.faqs.length > 0 && (
            <div className="mx-auto max-w-4xl space-y-6">
              <SectionHeading
                eyebrow="Traveler Questions"
                title={`${dest.name} Frequently Asked Questions`}
              />
              <Accordion type="single" collapsible className="space-y-3">
                {dest.faqs.map((faq, idx) => (
                  <AccordionItem key={idx} value={`faq-${idx}`}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          )}

          {/* 13. Related Destinations */}
          <div className="space-y-6">
            <SectionHeading
              align="left"
              eyebrow="Keep Exploring"
              title="Related Bangladesh Destinations"
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedDestinations.map((rel) => (
                <DomesticDestinationCard key={rel.id} destination={rel} />
              ))}
            </div>
          </div>

          {/* 14. Booking Inquiry CTA + Disclaimer */}
          <div className="rounded-3xl bg-gradient-to-br from-navy-dark via-navy to-royal p-8 text-white sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="space-y-2 max-w-2xl">
                <h2 className="text-2xl font-bold sm:text-3xl">
                  Ready to Plan Your {dest.name} Trip?
                </h2>
                <p className="text-sm text-slate-200">
                  Submit an inquiry to confirm transport options, resort
                  availability, and updated group pricing with MRH Global Travel.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button asChild variant="gold" size="lg">
                  <Link href={`/domestic-tours/book?destination=${dest.slug}`}>
                    Submit Booking Inquiry
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline-light" size="lg">
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
            <div className="mt-6 flex items-start gap-2 border-t border-white/15 pt-4 text-xs text-slate-300">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
              <p>{siteConfig.disclaimers.domesticTour}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
