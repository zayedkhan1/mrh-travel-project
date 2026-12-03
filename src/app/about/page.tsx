import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Eye, ShieldCheck, Target } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ConsultationCTA } from "@/components/shared/ConsultationCTA";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { imageConfig } from "@/config/images";
import {
  companyValues,
  processStepsData,
  teamMembersData,
  whyChooseData,
} from "@/data/content";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about MRH Global Travel — our mission, vision, core values, consultancy process, and team serving travelers from Bhulta, Narayanganj, Bangladesh.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About MRH Global Travel"
        title="Guiding Your Journey, Building Your Dreams."
        description="A trusted corporate travel agency and international consultancy dedicated to clear guidance, organized preparation, and client-first service."
        image={imageConfig.hero.about}
        imageAlt="MRH Global Travel consultation team"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Company Introduction & Background */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <Badge variant="gold" className="uppercase tracking-wider">
                Who We Are
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                International Travel Expertise Rooted in Integrity
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Headquartered in Bhulta, Rupganj, Narayanganj, MRH Global Travel
                serves individuals, families, students, and pilgrims across
                Bangladesh. We bridge the gap between complex international travel
                procedures and everyday travelers who need dependable, accurate
                support.
              </p>
              <p className="text-base leading-relaxed text-slate-600">
                From sacred Hajj &amp; Umrah journeys and global university
                applications to visit visas, work visa documentation, worldwide
                visa processing, and air ticketing, our consultancy focuses on
                honest expectations and meticulous preparation.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild variant="royal">
                  <Link href="/services">
                    Explore Our Services
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/contact">Visit Our Office</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
                <Image
                  src={imageConfig.aboutSection.passportTravel}
                  alt="Travel planning and international passport preparation"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <Card className="border-t-4 border-t-royal">
              <CardContent className="p-8 space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-royal/10 text-royal">
                  <Target className="h-6 w-6" />
                </div>
                <h2 className="text-2xl font-bold text-navy">Our Mission</h2>
                <p className="leading-relaxed text-slate-600">
                  To deliver reliable, transparent, and well-structured travel
                  and visa consultancy services that empower clients to prepare
                  their journeys with clarity, respect, and confidence.
                </p>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-gold">
              <CardContent className="p-8 space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/15 text-navy">
                  <Eye className="h-6 w-6 text-gold" />
                </div>
                <h2 className="text-2xl font-bold text-navy">Our Vision</h2>
                <p className="leading-relaxed text-slate-600">
                  To become a leading, most trusted international travel and
                  consultancy brand in Bangladesh—known for ethical guidance,
                  dependable client care, and lasting relationships.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Principles"
            title="Core Values That Guide Every Consultation"
            description="Every client file is handled with ethical transparency and practical care."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {companyValues.map((value) => (
              <Card key={value.title} className="bg-surface/40">
                <CardContent className="p-6 space-y-2.5">
                  <ShieldCheck className="h-6 w-6 text-royal" />
                  <h3 className="text-lg font-bold text-navy">{value.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose MRH Global Travel & Working Process */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <SectionHeading
              eyebrow="Our Strengths"
              title="Why Choose MRH Global Travel"
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {whyChooseData.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <h3 className="font-bold text-navy">{item.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Consultancy Workflow"
              title="Our Working Process"
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {processStepsData.map((step) => (
                <Card key={step.step}>
                  <CardContent className="p-6 space-y-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy text-sm font-bold text-gold-light">
                      0{step.step}
                    </span>
                    <h3 className="text-base font-bold text-navy">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section (Dummy Profiles) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Leadership & Advisors (Sample Profiles)"
            title="Meet Our Consultancy Team"
            description="Placeholder team profiles representing our key travel, pilgrimage, education, and visa divisions."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembersData.map((member) => (
              <Card key={member.id} className="overflow-hidden">
                <div className="relative h-64 w-full bg-slate-100">
                  <Image
                    src={member.avatar}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline" className="text-[10px]">
                      Sample Profile
                    </Badge>
                    <Compass className="h-4 w-4 text-gold" />
                  </div>
                  <h3 className="text-lg font-bold text-navy">{member.name}</h3>
                  <p className="text-xs font-semibold text-royal">
                    {member.role}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-600">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <ConsultationCTA />
    </>
  );
}
