import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  FileText,
  Info,
  ShieldCheck,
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
  title: "Work Visa Guidance",
  description:
    "Ethical work visa documentation guidance, attestation checklists, and embassy submission support for legitimate overseas employment.",
};

const employmentDestinations = [
  {
    flag: "🇸🇦",
    country: "Saudi Arabia",
    note: "Guidance on medical clearance, Wakala / visa block verification, Tasheer biometrics, and attestation workflows.",
  },
  {
    flag: "🇦🇪",
    country: "United Arab Emirates",
    note: "Certificate attestation guidance, entry permit documentation review, and flight coordination.",
  },
  {
    flag: "🇲🇾",
    country: "Malaysia",
    note: "Employment pass supporting file checks, medical compliance steps, and pre-departure briefing.",
  },
  {
    flag: "🇮🇹",
    country: "Italy & Europe",
    note: "Support organizing Nulla Osta, legalized translations, and VFS/embassy submission checklists.",
  },
];

const workDocs = [
  "Valid passport and compliant biometric photographs",
  "Verified employer sponsorship / official work permit authorization",
  "Academic certificates and skill/trade experience letters",
  "Document attestation & certified translations (where required)",
  "Police clearance certificate and authorized medical examination reports",
  "Embassy application forms and appointment confirmation",
];

export default function WorkVisaPage() {
  const workFaqs = faqsData.filter((f) => f.category === "Work Visa");

  return (
    <>
      <PageHero
        eyebrow="Overseas Employment Support"
        title="Work Visa Documentation & Process Guidance"
        description="Transparent, compliant guidance for professionals and skilled workers preparing documentation for verified overseas employment pathways."
        image={imageConfig.services.workVisa}
        imageAlt="Modern international business district"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Work Visa" },
        ]}
      >
        <div className="flex flex-wrap gap-3 pt-2">
          <Button asChild variant="gold" size="lg">
            <Link href="/apply?service=work-visa">
              Request Work Visa Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline-light" size="lg">
            <Link href="/contact">Contact Our Team</Link>
          </Button>
        </div>
      </PageHero>

      {/* Ethical Compliance Notice */}
      <section className="bg-white pt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/80 p-5 text-sm leading-relaxed text-slate-700">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <div>
              <p className="font-bold text-navy">
                Transparency &amp; Ethical Recruitment Notice
              </p>
              <p className="mt-1">
                MRH Global Travel never advertises fake job offers or
                guarantees work visa approvals. All overseas employment visas
                require legitimate employer sponsorship, official work permits,
                and approval by destination government authorities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Employment Destinations */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Regional Focus"
            title="Popular Employment Destinations"
            description="Regions where we assist clients with work visa file organization and compliance checklists."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {employmentDestinations.map((dest) => (
              <Card key={dest.country} className="bg-surface/40">
                <CardContent className="p-6 space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl" role="img" aria-label={dest.country}>
                      {dest.flag}
                    </span>
                    <h3 className="text-base font-bold text-navy">
                      {dest.country}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {dest.note}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Documentation & Process */}
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <Card className="lg:col-span-6">
              <CardContent className="p-7 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold-light">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <Badge variant="gold">Checklist</Badge>
                    <h2 className="mt-1 text-xl font-bold text-navy">
                      General Work Visa Documentation
                    </h2>
                  </div>
                </div>
                <ul className="space-y-3 text-sm text-slate-700">
                  {workDocs.map((doc) => (
                    <li key={doc} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="lg:col-span-6">
              <CardContent className="p-7 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-royal text-white">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <Badge variant="royal">Workflow</Badge>
                    <h2 className="mt-1 text-xl font-bold text-navy">
                      Work Visa Application Process
                    </h2>
                  </div>
                </div>
                <ol className="space-y-4 text-sm text-slate-700">
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-gold-light">
                      1
                    </span>
                    <div>
                      <p className="font-bold text-navy">
                        Initial File &amp; Permit Review
                      </p>
                      <p className="text-slate-600">
                        Verify employment authorization documents and passport readiness.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-gold-light">
                      2
                    </span>
                    <div>
                      <p className="font-bold text-navy">
                        Attestation, Medical &amp; Clearance
                      </p>
                      <p className="text-slate-600">
                        Guidance on MOFA/embassy attestations, police clearance, and medical steps.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-gold-light">
                      3
                    </span>
                    <div>
                      <p className="font-bold text-navy">
                        Embassy / VAC Submission
                      </p>
                      <p className="text-slate-600">
                        Accurate form review, biometric scheduling, and tracking guidance.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-gold-light">
                      4
                    </span>
                    <div>
                      <p className="font-bold text-navy">
                        Pre-Departure &amp; Air Ticketing
                      </p>
                      <p className="text-slate-600">
                        Coordinate flight routing and arrival readiness once visa is issued.
                      </p>
                    </div>
                  </li>
                </ol>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Professional Consultation & FAQ */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-surface p-6">
            <ShieldCheck className="h-8 w-8 shrink-0 text-royal" />
            <div>
              <h3 className="text-base font-bold text-navy">
                Need a Document Verification Consultation?
              </h3>
              <p className="text-sm text-slate-600">
                Bring your employment documents or inquiry details to our Bhulta
                office or submit an online consultation request.
              </p>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Work Visa FAQ"
              title="Frequently Asked Questions"
            />
            <div className="mt-8">
              <FaqAccordion items={workFaqs} />
            </div>
          </div>
        </div>
      </section>

      <ConsultationCTA
        title="Need Help Organizing Work Visa Documents?"
        description="Speak with an MRH Global Travel consultant for honest, step-by-step documentation guidance."
        primaryHref="/apply?service=work-visa"
        primaryLabel="Book Work Visa Consultation"
      />
    </>
  );
}
