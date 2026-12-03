import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  FileText,
  GraduationCap,
  Info,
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
  title: "Student Consultancy",
  description:
    "International education consultancy and student visa documentation guidance for UK, USA, Canada, Australia, Malaysia, and Europe.",
};

const studyDestinations = [
  {
    flag: "🇬🇧",
    country: "United Kingdom",
    highlights: "Russell Group & modern universities, 1-year Master's options, CAS & UKVI documentation guidance.",
    slug: "united-kingdom",
  },
  {
    flag: "🇺🇸",
    country: "United States",
    highlights: "Diverse undergraduate & STEM graduate programs, I-20 review, SEVIS & DS-160 interview preparation.",
    slug: "united-states",
  },
  {
    flag: "🇨🇦",
    country: "Canada",
    highlights: "Designated Learning Institutions (DLIs), co-op programs, Study Permit & SOP file structuring.",
    slug: "canada",
  },
  {
    flag: "🇦🇺",
    country: "Australia",
    highlights: "Globally ranked campuses, Genuine Student (GS) statement review, CoE & Subclass 500 checklist.",
    slug: "australia",
  },
  {
    flag: "🇲🇾",
    country: "Malaysia",
    highlights: "Accessible tuition, international branch campuses, EMGS Student Pass documentation support.",
    slug: "malaysia",
  },
  {
    flag: "🇪🇺",
    country: "European Destinations",
    highlights: "Italy, Germany & Schengen study pathways, university pre-enrollment & DOV/visa checklists.",
    slug: "italy",
  },
];

const applicationProcess = [
  {
    step: "01",
    title: "Academic & Career Profiling",
    text: "Review your transcripts, English test readiness, budget, and preferred intake timeline.",
  },
  {
    step: "02",
    title: "Course & University Shortlisting",
    text: "Identify realistic programs and destinations aligned with your academic background.",
  },
  {
    step: "03",
    title: "Admission & Scholarship File Prep",
    text: "Organize application forms, SOPs, CVs, recommendation letters, and scholarship essays.",
  },
  {
    step: "04",
    title: "Student Visa Documentation",
    text: "Verify financial sponsor records, health cover, biometrics, and pre-departure plans.",
  },
];

export default function StudentConsultancyPage() {
  const studentFaqs = faqsData.filter(
    (f) => f.category === "Student Consultancy"
  );

  return (
    <>
      <PageHero
        eyebrow="International Education"
        title="Student Consultancy & Study Abroad Guidance"
        description="Structured advisory for students aspiring to study in the UK, USA, Canada, Australia, Malaysia, and Europe — from course shortlisting to student visa file preparation."
        image={imageConfig.services.studentConsultancy}
        imageAlt="University students and international education"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Student Consultancy" },
        ]}
      >
        <div className="flex flex-wrap gap-3 pt-2">
          <Button asChild variant="gold" size="lg">
            <Link href="/apply?service=student-consultancy">
              Book Student Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline-light" size="lg">
            <Link href="/destinations">Explore Destinations</Link>
          </Button>
        </div>
      </PageHero>

      {/* Study Destination Cards */}
      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Study Destinations"
            title="Popular Global Study Destinations"
            description="Explore key academic hubs where our counselors assist students with application and visa documentation."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {studyDestinations.map((dest) => (
              <Card key={dest.country} className="flex flex-col justify-between">
                <CardContent className="p-6 space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl" role="img" aria-label={dest.country}>
                      {dest.flag}
                    </span>
                    <h3 className="text-lg font-bold text-navy">
                      {dest.country}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {dest.highlights}
                  </p>
                  <div className="pt-2">
                    <Link
                      href={`/apply?service=student-consultancy&destination=${encodeURIComponent(dest.country)}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-royal hover:underline"
                    >
                      Inquire for {dest.country}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Guidance Pillars + Scholarship Info */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow="Academic & Visa Support"
            title="End-to-End Student Advisory Pillars"
          />

          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                icon: GraduationCap,
                title: "Admission & Program Guidance",
                points: [
                  "Evaluate academic eligibility and English proficiency requirements",
                  "Match degree programs to long-term academic and career goals",
                  "Clarify intake deadlines (January, May, September)",
                ],
              },
              {
                icon: BookOpen,
                title: "University Application Guidance",
                points: [
                  "Checklists for transcripts, certificates, CV, and references",
                  "Constructive feedback on Statement of Purpose (SOP) structure",
                  "Follow-up guidance for conditional and unconditional offers",
                ],
              },
              {
                icon: FileText,
                title: "Student Visa Documentation Guidance",
                points: [
                  "Detailed financial maintenance and sponsor document verification",
                  "Assistance organizing CAS / I-20 / LOA / CoE / EMGS records",
                  "Biometrics, medical, and visa interview preparation briefings",
                ],
              },
              {
                icon: Award,
                title: "Scholarship Information",
                points: [
                  "Guidance on researching merit-based university tuition discounts",
                  "Overview of government and external scholarship deadlines",
                  "Tips for preparing clear scholarship motivation statements",
                ],
              },
            ].map((pillar) => (
              <Card key={pillar.title} className="bg-surface/40">
                <CardContent className="p-7 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold-light">
                      <pillar.icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-navy">
                      {pillar.title}
                    </h3>
                  </div>
                  <ul className="space-y-2 text-sm text-slate-600">
                    {pillar.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-xs leading-relaxed text-slate-700">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <p>
              MRH Global Travel provides independent student counseling and
              application guidance. We do not claim formal university
              partnerships where none exist, nor do we guarantee university
              admission, scholarship awards, or student visa approval.
            </p>
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="bg-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            light
            eyebrow="Step by Step"
            title="Student Application Process"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {applicationProcess.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-white/15 bg-white/5 p-6"
              >
                <Badge variant="darkGold" className="mb-3">
                  Step {item.step}
                </Badge>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Student FAQ"
            title="Frequently Asked Questions"
          />
          <div className="mt-10">
            <FaqAccordion items={studentFaqs} />
          </div>
        </div>
      </section>

      <ConsultationCTA
        title="Ready to Plan Your Study Abroad Path?"
        description="Speak with a student consultancy advisor to review your academic profile, target intake, and documentation checklist."
        primaryHref="/apply?service=student-consultancy"
        primaryLabel="Book Student Consultation"
      />
    </>
  );
}
