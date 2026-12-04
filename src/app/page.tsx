import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  FileCheck2,
  Globe2,
  Headphones,
  Quote,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { DestinationCard } from "@/components/shared/DestinationCard";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { ConsultationCTA } from "@/components/shared/ConsultationCTA";
import { ServiceIcon } from "@/components/shared/ServiceIcon";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/MotionPrimitives";
import { HeroInquiryWidget } from "@/components/home/HeroInquiryWidget";
import { imageConfig } from "@/config/images";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";
import { destinationsData } from "@/data/destinations";
import {
  processStepsData,
  testimonialsData,
  whyChooseData,
} from "@/data/content";
import { faqsData } from "@/data/faqs";
import type { WhyChooseItem } from "@/types";

function WhyChooseIcon({ icon }: { icon: WhyChooseItem["icon"] }) {
  switch (icon) {
    case "shield-check":
      return <ShieldCheck className="h-6 w-6" />;
    case "users":
      return <Users className="h-6 w-6" />;
    case "file-check":
      return <FileCheck2 className="h-6 w-6" />;
    case "globe-2":
      return <Globe2 className="h-6 w-6" />;
    case "headphones":
      return <Headphones className="h-6 w-6" />;
    case "compass":
      return <Compass className="h-6 w-6" />;
  }
}

export default function HomePage() {
  const previewFaqs = faqsData.slice(0, 6);
  const heroFeaturedServices = [
    servicesData[0], // Hajj & Umrah
    servicesData[1], // Student Consultancy
    servicesData[5], // Worldwide Visa Processing
    servicesData[4], // Air Ticketing
  ];

  return (
    <>
      {/* Section 1: Hero Section */}
      <section className="relative overflow-hidden bg-navy-dark text-white">
        {/* Full-Width Travel Background Image */}
        <div className="absolute inset-0">
          <Image
            src={imageConfig.hero.main}
            alt="International airplane flight above the clouds"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/65 via-navy-dark/30 to-navy-dark/15" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-18 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Side: Introduction, Headline, Description & CTAs */}
            <FadeIn direction="right" className="space-y-6 lg:col-span-6">
              <Badge variant="darkGold" className="uppercase tracking-wider">
                {siteConfig.companyName} &bull; {siteConfig.tagline}
              </Badge>

              <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                Your Journey to the World{" "}
                <span className="text-gold-light">Starts Here.</span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-slate-100 sm:text-lg">
                Your trusted international travel consultancy and Bangladesh
                domestic tour partner — guiding pilgrims, students, families,
                and professionals with Hajj &amp; Umrah, study abroad, global
                visa processing, and air ticketing.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Button asChild variant="gold" size="lg">
                  <Link href="/services">
                    Explore Our Services
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline-light" size="lg">
                  <Link href="/contact">Contact Our Experts</Link>
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-3 border-t border-white/15 pt-5 text-xs sm:max-w-lg">
                <div>
                  <p className="text-lg font-extrabold text-gold-light sm:text-xl">
                    6 Divisions
                  </p>
                  <p className="text-slate-200">Core Travel Services</p>
                </div>
                <div>
                  <p className="text-lg font-extrabold text-gold-light sm:text-xl">
                    16+ Places
                  </p>
                  <p className="text-slate-200">Bangladesh &amp; Global</p>
                </div>
                <div>
                  <p className="text-lg font-extrabold text-gold-light sm:text-xl">
                    1-on-1 Care
                  </p>
                  <p className="text-slate-200">Transparent Guidance</p>
                </div>
              </div>
            </FadeIn>

            {/* Right Side: 4-Image Grid Representing Main Services */}
            <FadeIn direction="left" className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4 sm:gap-5">
                {heroFeaturedServices.map((service, index) => (
                  <Link
                    key={service.slug}
                    href={service.href}
                    className={`group relative overflow-hidden rounded-2xl border border-white/25 bg-navy-dark/40 shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:border-gold-light/70 ${
                      index % 2 === 1 ? "sm:translate-y-4" : ""
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full sm:aspect-[4/4.2]">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        priority={index < 2}
                        sizes="(max-width: 640px) 46vw, (max-width: 1024px) 45vw, 24vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/95 via-navy-dark/35 to-transparent" />

                      <div className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/95 text-navy shadow-md transition-colors group-hover:bg-gold group-hover:text-navy-dark">
                        <ServiceIcon name={service.icon} className="h-4.5 w-4.5" />
                      </div>

                      <div className="absolute bottom-3 left-3 right-3 space-y-1">
                        <p className="text-sm font-bold leading-snug text-white group-hover:text-gold-light transition-colors sm:text-base">
                          {service.title}
                        </p>
                        <p className="hidden text-[11px] leading-snug text-slate-200 line-clamp-2 sm:block">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </FadeIn>
          </div>

          <div className="mt-12 sm:mt-16">
            <HeroInquiryWidget />
          </div>
        </div>
      </section>

      {/* Section 2: Our Services */}
      <section className="bg-surface py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              eyebrow="Our Core Services"
              title="Comprehensive Travel & Visa Consultancy"
              description="Six specialized service divisions built around clarity, accuracy, and respectful guidance for every stage of your international journey."
            />
          </FadeIn>

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((service) => (
              <StaggerItem key={service.slug}>
                <ServiceCard service={service} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Section 3: Why Choose MRH Global Travel? */}
      <section className="bg-white py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              eyebrow="Why Choose Us"
              title="Why Choose MRH Global Travel?"
              description="We combine corporate discipline with personal care so every inquiry receives honest, structured, and responsive guidance."
            />
          </FadeIn>

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseData.map((item) => (
              <StaggerItem key={item.id}>
                <Card className="h-full border-slate-200/80 bg-surface/40 hover:bg-white hover:shadow-md transition-all">
                  <CardContent className="p-6 space-y-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-gold-light shadow-xs">
                      <WhyChooseIcon icon={item.icon} />
                    </div>
                    <h3 className="text-lg font-bold text-navy">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Section 4: About Our Company */}
      <section className="bg-surface py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <FadeIn direction="right" className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-lg">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                  <Image
                    src={imageConfig.aboutSection.officeConsultancy}
                    alt="MRH Global Travel consultancy session"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between rounded-2xl bg-navy px-5 py-4 text-white">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                      Serving Clients From
                    </p>
                    <p className="text-sm font-bold">
                      Bhulta, Rupganj, Narayanganj &amp; Nationwide
                    </p>
                  </div>
                  <Sparkles className="h-6 w-6 shrink-0 text-gold" />
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="left" className="space-y-6 lg:col-span-6">
              <SectionHeading
                align="left"
                eyebrow="About Our Company"
                title="Built on Trust, Clarity, and Global Readiness"
                description="MRH Global Travel is an international travel agency and consultancy committed to helping individuals, students, families, and pilgrims navigate cross-border travel with confidence."
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                  <h3 className="text-base font-bold text-navy">Our Mission</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    To provide transparent, well-organized travel, pilgrimage,
                    education, and visa guidance tailored to each client&apos;s
                    genuine goals.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                  <h3 className="text-base font-bold text-navy">Our Vision</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    To be recognized as a dependable, ethical travel consultancy
                    partner connecting Bangladesh to global opportunities.
                  </p>
                </div>
              </div>

              <div className="pt-1">
                <Button asChild variant="default" size="lg">
                  <Link href="/about">
                    Learn More About Us
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Section 5: Popular Destinations */}
      <section className="bg-white py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <SectionHeading
                align="left"
                eyebrow="Global Reach"
                title="Popular Destinations"
                description="Explore country-specific guidance for study, family visits, pilgrimage, and business travel."
              />
              <Button asChild variant="outline" className="shrink-0">
                <Link href="/destinations">
                  View All Destinations
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </FadeIn>

          <StaggerContainer className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {destinationsData.map((dest) => (
              <StaggerItem key={dest.slug}>
                <DestinationCard destination={dest} ctaLabel="Explore" />
              </StaggerItem>
            ))}
          </StaggerContainer>

          <p className="mt-6 text-center text-xs text-slate-500">
            {siteConfig.disclaimers.visa}
          </p>
        </div>
      </section>

      {/* Section 6: How Our Process Works */}
      <section className="bg-navy py-18 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              light
              eyebrow="Simple Workflow"
              title="How Our Process Works"
              description="Four structured steps designed to keep your paperwork, scheduling, and travel planning clear from day one."
            />
          </FadeIn>

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processStepsData.map((item) => (
              <StaggerItem key={item.step}>
                <div className="relative h-full rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-xs">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold text-base font-extrabold text-navy">
                    0{item.step}
                  </div>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Section 7: Featured Hajj & Umrah */}
      <section className="islamic-pattern-bg bg-gold-pale/55 py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <FadeIn direction="right" className="space-y-6 lg:col-span-6">
              <Badge variant="gold" className="uppercase tracking-wider">
                Sacred Journey Assistance
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                Dedicated Guidance for{" "}
                <span className="font-serif text-royal">Hajj &amp; Umrah</span>
              </h2>
              <p className="text-base leading-relaxed text-slate-700">
                Preparing for Makkah and Madinah deserves thoughtful care and
                attentive coordination. We assist pilgrims and families with
                documentation checklists, visa guidance, flight routing, and
                stay-and-transport planning so you can focus on worship with
                peace of mind.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {[
                  "Step-by-step passport & visa documentation guidance",
                  "Coordinated flight planning to Jeddah or Madinah",
                  "Makkah & Madinah accommodation and transfer assistance",
                  "Dedicated pre-departure orientation for first-time pilgrims",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild variant="default" size="lg">
                  <Link href="/services/hajj-umrah">
                    Explore Hajj &amp; Umrah
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/apply?service=hajj-umrah">
                    Request Consultation
                  </Link>
                </Button>
              </div>
            </FadeIn>

            <FadeIn direction="left" className="lg:col-span-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-gold/30 shadow-lg">
                  <Image
                    src={imageConfig.hajjUmrah.makkah}
                    alt="Masjid al-Haram in Makkah"
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                      Makkah al-Mukarramah
                    </p>
                    <p className="text-base font-bold">Sacred Haramain</p>
                  </div>
                </div>
                <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-gold/30 shadow-lg sm:mt-8">
                  <Image
                    src={imageConfig.hajjUmrah.madinah}
                    alt="Al-Masjid an-Nabawi in Madinah"
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                      Al-Madinah al-Munawwarah
                    </p>
                    <p className="text-base font-bold">City of Peace</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Section 8: Customer Testimonials (Demo Content) */}
      <section className="bg-white py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              eyebrow="Client Feedback (Sample Preview)"
              title="Trusted by Travelers & Families"
              description="Demo testimonials illustrating the client experience across our consultancy services."
            />
          </FadeIn>

          <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonialsData.map((item) => (
              <StaggerItem key={item.id}>
                <Card className="flex h-full flex-col justify-between border-slate-200 bg-surface/40">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <Quote className="h-7 w-7 text-gold" />
                      <Badge variant="outline" className="text-[11px]">
                        Demo Review
                      </Badge>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-700 italic">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                    <div className="flex items-center gap-3 pt-2 border-t border-slate-200/80">
                      <div className="relative h-11 w-11 overflow-hidden rounded-full bg-slate-200">
                        <Image
                          src={item.avatar}
                          alt={item.name}
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-navy">{item.name}</p>
                        <p className="text-xs text-slate-500">
                          {item.service} &bull; {item.location}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <p className="mt-6 text-center text-xs text-slate-500">
            {siteConfig.disclaimers.testimonials}
          </p>
        </div>
      </section>

      {/* Section 9: FAQ Preview */}
      <section className="bg-surface py-18 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              eyebrow="Common Questions"
              title="Frequently Asked Questions"
              description="Quick answers about our travel consultancy, documentation process, and inquiry workflow."
            />
          </FadeIn>

          <div className="mt-10">
            <FaqAccordion items={previewFaqs} />
          </div>

          <div className="mt-8 text-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/faq">
                Browse All Categorized FAQs
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Section 10: Contact CTA */}
      <ConsultationCTA />
    </>
  );
}
