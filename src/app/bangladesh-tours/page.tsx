import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Bus,
  CheckCircle2,
  Compass,
  Headphones,
  Quote,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/shared/SectionHeading";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/MotionPrimitives";
import { BangladeshHeroSearch } from "@/components/bangladesh/BangladeshHeroSearch";
import { DomesticDestinationCard } from "@/components/bangladesh/DomesticDestinationCard";
import { DomesticPackageCard } from "@/components/bangladesh/DomesticPackageCard";
import { BangladeshDestinationMap } from "@/components/bangladesh/BangladeshDestinationMap";
import { imageConfig } from "@/config/images";
import { siteConfig } from "@/config/site";
import { bangladeshDestinationsData } from "@/data/bangladesh-destinations";
import { bangladeshPackagesData } from "@/data/bangladesh-packages";
import {
  domesticHowItWorks,
  domesticSampleReviews,
  domesticTourCategories,
  domesticWhyTravelWithUs,
} from "@/data/bangladesh-tours";

export const metadata: Metadata = {
  title: "Explore Bangladesh — Domestic Tours & Holiday Packages",
  description:
    "Discover breathtaking Bangladesh destinations including Cox's Bazar, Sajek Valley, Bandarban, Sylhet, Srimangal, Saint Martin's Island, and Sundarbans with MRH Global Travel.",
  openGraph: {
    title: "Discover the Beauty of Bangladesh | MRH Global Travel",
    description:
      "Explore 16 iconic destinations and curated domestic tour packages across Bangladesh with MRH Global Travel.",
    images: [{ url: imageConfig.hero.bangladeshTours }],
  },
};

const whyIcons = [
  ShieldCheck,
  Compass,
  Bus,
  Building2,
  Users,
  Headphones,
];

export default function BangladeshToursPage() {
  const featuredPackages = bangladeshPackagesData.filter((p) => p.isFeatured);

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-navy-dark text-white">
        <div className="absolute inset-0">
          <Image
            src={imageConfig.hero.bangladeshTours}
            alt="Lush mountains and river valley landscape in Bangladesh"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/85 via-navy/80 to-navy-dark/95" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <Badge variant="darkGold" className="uppercase tracking-wider">
              Explore Bangladesh &bull; Domestic Tourism
            </Badge>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Discover the Beauty of{" "}
              <span className="text-gold-light">Bangladesh</span>
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Explore breathtaking destinations, unforgettable adventures, and
              amazing experiences across Bangladesh with MRH Global Travel.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button asChild variant="gold" size="lg">
                <Link href="/domestic-packages">
                  Explore Tours
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline-light" size="lg">
                <Link href="#destinations">Browse 16 Destinations</Link>
              </Button>
            </div>
          </div>

          <div className="mt-10">
            <BangladeshHeroSearch />
          </div>
        </div>
      </section>

      {/* Popular Destinations (All 16) */}
      <section id="destinations" className="bg-surface py-18 sm:py-24 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              eyebrow="16 Iconic Places"
              title="Popular Destinations Across Bangladesh"
              description="From hill-tract cloud valleys and coral islands to mangrove creeks and UNESCO heritage sites — click any destination for complete travel guidance."
            />
          </FadeIn>

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bangladeshDestinationsData.map((dest) => (
              <StaggerItem key={dest.id}>
                <DomesticDestinationCard destination={dest} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Interactive Bangladesh Map */}
      <section className="bg-white py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <FadeIn>
            <SectionHeading
              eyebrow="Destination Explorer"
              title="Interactive Bangladesh Travel Map"
              description="Filter by region or select any destination marker on the map to preview highlights and jump directly to full travel guides."
            />
          </FadeIn>
          <BangladeshDestinationMap destinations={bangladeshDestinationsData} />
        </div>
      </section>

      {/* Featured Tour Packages */}
      <section className="bg-surface py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                align="left"
                eyebrow="Sample Domestic Itineraries"
                title="Featured Bangladesh Tour Packages"
                description="Explore organized weekend and multi-day demo packages with transparent inquiry-based booking."
              />
              <Button asChild variant="outline" className="shrink-0">
                <Link href="/domestic-packages">
                  View All {bangladeshPackagesData.length} Packages
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </FadeIn>

          <StaggerContainer className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredPackages.map((pkg) => (
              <StaggerItem key={pkg.id}>
                <DomesticPackageCard pkg={pkg} />
              </StaggerItem>
            ))}
          </StaggerContainer>

          <p className="mt-6 text-center text-xs text-slate-500">
            {siteConfig.disclaimers.domesticTour}
          </p>
        </div>
      </section>

      {/* Tour Categories */}
      <section className="bg-white py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              eyebrow="Travel Styles"
              title="Browse Tours by Category"
              description="Choose a travel style that fits your pace, group size, and weekend schedule."
            />
          </FadeIn>

          <StaggerContainer className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {domesticTourCategories.map((cat) => (
              <StaggerItem key={cat.name}>
                <Link
                  href={`/domestic-packages?category=${encodeURIComponent(cat.name)}`}
                  className="group block h-full rounded-2xl border border-slate-200 bg-surface/50 p-6 transition-all hover:-translate-y-1 hover:border-royal/40 hover:bg-white hover:shadow-md"
                >
                  <Badge variant="gold" className="mb-3">
                    {cat.badge}
                  </Badge>
                  <h3 className="text-lg font-bold text-navy group-hover:text-royal transition-colors">
                    {cat.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {cat.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-royal">
                    Explore Category
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Why Travel With MRH Global Travel */}
      <section className="bg-surface py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              eyebrow="Domestic Travel Care"
              title="Why Travel With MRH Global Travel?"
              description="Practical planning, reliable transport coordination, and honest support for domestic tours across Bangladesh."
            />
          </FadeIn>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {domesticWhyTravelWithUs.map((item, idx) => {
              const IconComp = whyIcons[idx % whyIcons.length];
              return (
                <Card key={item.title} className="bg-white">
                  <CardContent className="p-6 space-y-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold-light">
                      <IconComp className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-bold text-navy">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-navy py-18 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              light
              eyebrow="Easy Booking Inquiry"
              title="How It Works"
              description="Four straightforward steps to plan your next domestic getaway with MRH Global Travel."
            />
          </FadeIn>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {domesticHowItWorks.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-white/15 bg-white/5 p-6"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold text-base font-extrabold text-navy">
                  0{step.step}
                </div>
                <h3 className="text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews (Clearly Labeled Dummy Content) */}
      <section className="bg-white py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              eyebrow="Sample Reviews (Demo Content)"
              title="Traveler Stories Across Bangladesh"
              description="Illustrative sample reviews demonstrating domestic tour experiences; verified client reviews will be published here."
            />
          </FadeIn>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {domesticSampleReviews.map((review) => (
              <Card key={review.id} className="bg-surface/40">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <Quote className="h-6 w-6 text-gold" />
                    <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-navy border border-slate-200">
                      <Star className="h-3 w-3 fill-gold text-gold" />
                      {review.rating.toFixed(1)} &bull; Sample
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700 italic">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 border-t border-slate-200/80 pt-3">
                    <div className="relative h-10 w-10 overflow-hidden rounded-full bg-slate-200">
                      <Image
                        src={review.avatar}
                        alt={review.name}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-navy">{review.name}</p>
                      <p className="text-xs text-slate-500">
                        {review.tourName} &bull; {review.location}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy-dark via-navy to-royal py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-gold/30 bg-white/5 p-8 backdrop-blur-xs sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold-light">
                <CheckCircle2 className="h-4 w-4" />
                Explore Bangladesh With MRH Global Travel
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Your Next Bangladesh Adventure Starts Here!
              </h2>
              <p className="text-base text-slate-200">
                Browse our destinations and sample itineraries, or talk with our
                team to organize a customized family, couple, or group trip.
              </p>
            </div>
            <div className="flex flex-wrap gap-3.5">
              <Button asChild variant="gold" size="lg">
                <Link href="#destinations">
                  Explore Destinations
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline-light" size="lg">
                <Link href="/contact">Contact Our Team</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
