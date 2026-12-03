import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Building2,
  Bus,
  Calendar,
  CheckCircle2,
  Clock,
  Info,
  MapPin,
  MessageCircle,
  Star,
  Users,
  XCircle,
} from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  bangladeshPackagesData,
  getBangladeshPackageBySlug,
} from "@/data/bangladesh-packages";
import { formatBdtPrice } from "@/data/bangladesh-tours";
import { siteConfig } from "@/config/site";

export async function generateStaticParams() {
  return bangladeshPackagesData.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getBangladeshPackageBySlug(slug);
  if (!pkg) {
    return { title: "Package Not Found" };
  }
  return {
    title: `${pkg.title} — Bangladesh Tour Package`,
    description: pkg.shortDescription,
    openGraph: {
      title: `${pkg.title} | MRH Global Travel`,
      description: pkg.shortDescription,
      images: [{ url: pkg.coverImage }],
    },
  };
}

export default async function DomesticPackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = getBangladeshPackageBySlug(slug);

  if (!pkg) {
    notFound();
  }

  const whatsappDirectUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hello MRH Global Travel, I would like to inquire about the "${pkg.title}" (${pkg.destinationName}, ${pkg.duration}) package.`
  )}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: pkg.title,
    description: pkg.description,
    touristType: pkg.category,
    image: pkg.coverImage,
    itinerary: pkg.itinerary.map((day) => ({
      "@type": "City",
      name: `Day ${day.day}: ${day.title}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        eyebrow={`${pkg.category} • ${pkg.destinationName}`}
        title={pkg.title}
        description={pkg.shortDescription}
        image={pkg.coverImage}
        imageAlt={pkg.coverAlt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Bangladesh Tours", href: "/bangladesh-tours" },
          { label: "Packages", href: "/domestic-packages" },
          { label: pkg.title },
        ]}
      />

      <section className="bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Large Image Gallery */}
          <div className="grid gap-4 md:grid-cols-12">
            <div className="relative h-72 overflow-hidden rounded-3xl border border-slate-200 bg-navy shadow-md md:col-span-7 md:h-96">
              <Image
                src={pkg.gallery[0] || pkg.coverImage}
                alt={pkg.coverAlt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 60vw"
                className="object-cover"
              />
            </div>
            <div className="grid gap-4 md:col-span-5">
              {(pkg.gallery.slice(1, 3).length > 0
                ? pkg.gallery.slice(1, 3)
                : [pkg.coverImage, pkg.coverImage]
              ).map((img, idx) => (
                <div
                  key={`${img}-${idx}`}
                  className="relative h-44 overflow-hidden rounded-2xl border border-slate-200 bg-navy shadow-sm md:h-[184px]"
                >
                  <Image
                    src={img}
                    alt={`${pkg.title} highlight photo ${idx + 2}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Main Details Column */}
            <div className="space-y-8 lg:col-span-8">
              {/* Quick Highlights */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Card>
                  <CardContent className="p-4 space-y-1">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase text-royal">
                      <MapPin className="h-3.5 w-3.5" /> Destination
                    </span>
                    <p className="text-sm font-bold text-navy">
                      <Link
                        href={`/bangladesh-tours/${pkg.destinationSlug}`}
                        className="hover:text-royal hover:underline"
                      >
                        {pkg.destinationName}
                      </Link>
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 space-y-1">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase text-royal">
                      <Clock className="h-3.5 w-3.5" /> Duration
                    </span>
                    <p className="text-sm font-bold text-navy">{pkg.duration}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 space-y-1">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase text-royal">
                      <Users className="h-3.5 w-3.5" /> Group Size
                    </span>
                    <p className="text-sm font-bold text-navy">
                      {pkg.minTravelers} – {pkg.maxTravelers} Travelers
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 space-y-1">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase text-royal">
                      <Star className="h-3.5 w-3.5 fill-gold text-gold" /> Sample Rating
                    </span>
                    <p className="text-sm font-bold text-navy">
                      {pkg.sampleRating.toFixed(1)} / 5 ({pkg.sampleReviewCount} Demo)
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Detailed Description */}
              <Card>
                <CardContent className="p-7 space-y-3">
                  <Badge variant="gold">Package Overview</Badge>
                  <h2 className="text-2xl font-bold text-navy">
                    About This Tour Package
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                    {pkg.description}
                  </p>
                </CardContent>
              </Card>

              {/* Day-by-Day Itinerary */}
              <Card>
                <CardContent className="p-7 space-y-5">
                  <h2 className="text-2xl font-bold text-navy">
                    Day-by-Day Sample Itinerary
                  </h2>
                  <div className="space-y-5">
                    {pkg.itinerary.map((day) => (
                      <div
                        key={day.day}
                        className="relative rounded-2xl border border-slate-200 bg-surface/50 p-5 space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 rounded-full bg-navy px-3 py-1 text-xs font-bold text-gold-light">
                            Day 0{day.day}
                          </span>
                          {day.meals && (
                            <span className="text-xs font-medium text-slate-500">
                              Meals: {day.meals}
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-bold text-navy">
                          {day.title}
                        </h3>
                        <ul className="space-y-2 text-sm text-slate-700">
                          {day.activities.map((act) => (
                            <li key={act} className="flex items-start gap-2">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                              <span>{act}</span>
                            </li>
                          ))}
                        </ul>
                        {day.overnight && (
                          <p className="text-xs font-semibold text-royal pt-1">
                            Overnight: {day.overnight}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Hotel & Transportation */}
              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardContent className="p-6 space-y-3">
                    <h3 className="flex items-center gap-2 text-lg font-bold text-navy">
                      <Building2 className="h-5 w-5 text-royal" />
                      Hotel &amp; Accommodation Info
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {pkg.hotelInfo}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 space-y-3">
                    <h3 className="flex items-center gap-2 text-lg font-bold text-navy">
                      <Bus className="h-5 w-5 text-royal" />
                      Transportation Details
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {pkg.transportationDetails}
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Included & Excluded Services */}
              <div className="grid gap-6 md:grid-cols-2">
                <Card className="border-t-4 border-t-emerald-600">
                  <CardContent className="p-6 space-y-3">
                    <h3 className="text-lg font-bold text-navy">
                      Included Services
                    </h3>
                    <ul className="space-y-2.5 text-sm text-slate-700">
                      {pkg.includedServices.map((inc) => (
                        <li key={inc} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-t-4 border-t-rose-500">
                  <CardContent className="p-6 space-y-3">
                    <h3 className="text-lg font-bold text-navy">
                      Excluded Services
                    </h3>
                    <ul className="space-y-2.5 text-sm text-slate-700">
                      {pkg.excludedServices.map((exc) => (
                        <li key={exc} className="flex items-start gap-2">
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                          <span>{exc}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>

              {/* Instructions & Cancellation Policy */}
              <Card>
                <CardContent className="p-7 space-y-5">
                  <div>
                    <h3 className="flex items-center gap-2 text-lg font-bold text-navy">
                      <AlertCircle className="h-5 w-5 text-gold" />
                      Important Travel Instructions
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-slate-600">
                      {pkg.importantInstructions.map((inst) => (
                        <li key={inst} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                          <span>{inst}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-slate-200 pt-5">
                    <h3 className="text-base font-bold text-navy">
                      Cancellation &amp; Inquiry Policy
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {pkg.cancellationPolicy}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* FAQs */}
              {pkg.faqs.length > 0 && (
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold text-navy">
                    Frequently Asked Questions
                  </h2>
                  <Accordion type="single" collapsible className="space-y-3">
                    {pkg.faqs.map((faq, idx) => (
                      <AccordionItem key={idx} value={`pkg-faq-${idx}`}>
                        <AccordionTrigger>{faq.question}</AccordionTrigger>
                        <AccordionContent>{faq.answer}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              )}
            </div>

            {/* Sticky Booking Summary Card */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 space-y-6">
                <Card className="border-2 border-navy/10 bg-white shadow-xl">
                  <CardContent className="p-6 space-y-5">
                    <div className="flex items-center justify-between">
                      <Badge variant="gold">Demo Pricing</Badge>
                      <span className="text-xs font-semibold text-royal">
                        Inquiry-Based
                      </span>
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">
                        Starting Sample Price Per Person
                      </p>
                      <p className="text-3xl font-extrabold text-navy">
                        {formatBdtPrice(pkg.pricePerPerson)}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Child demo rate: {formatBdtPrice(pkg.childPricePerPerson)}
                      </p>
                    </div>

                    <div className="space-y-2 border-y border-slate-200 py-4 text-xs">
                      <p className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-navy">
                        <Calendar className="h-4 w-4 text-gold" />
                        Available Travel Dates (Sample)
                      </p>
                      <ul className="space-y-1.5 text-slate-600">
                        {pkg.availableDates.map((d) => (
                          <li key={d} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-royal" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-3">
                      <Button asChild variant="gold" size="lg" className="w-full">
                        <Link href={`/domestic-tours/book?package=${pkg.slug}`}>
                          Book This Tour
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button asChild variant="outline" size="lg" className="w-full">
                        <a
                          href={whatsappDirectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MessageCircle className="h-4 w-4 text-emerald-600" />
                          Ask on WhatsApp
                        </a>
                      </Button>
                    </div>

                    <div className="flex items-start gap-2 rounded-xl bg-surface p-3 text-[11px] leading-relaxed text-slate-600">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-royal" />
                      <p>
                        Submitting a booking request does not auto-confirm hotel
                        or transport seats. Our team contacts you to verify
                        arrangements and final pricing.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
