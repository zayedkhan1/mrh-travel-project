import * as React from "react";
import type { Metadata } from "next";
import { Phone, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { ApplicationForm } from "@/components/forms/ApplicationForm";
import { Card, CardContent } from "@/components/ui/card";
import { imageConfig } from "@/config/images";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Apply Now & Book Consultation",
  description:
    "Submit your travel, Hajj & Umrah, student consultancy, visa, or air ticketing inquiry with MRH Global Travel.",
};

export default function ApplyPage() {
  return (
    <>
      <PageHero
        eyebrow="Consultation & Inquiry"
        title="Apply Now & Schedule a Consultation"
        description="Select your required service below to unlock relevant questions and share your travel goals with an MRH Global Travel advisor."
        image={imageConfig.hero.services}
        imageAlt="Travel consultation and application desk"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Apply Now" }]}
      />

      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Card>
                <CardContent className="p-7 sm:p-9 space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-navy">
                      Client Inquiry &amp; Application Form
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Complete the fields below. Additional service-specific
                      options adjust automatically based on your selection.
                    </p>
                  </div>
                  <React.Suspense
                    fallback={
                      <div className="h-96 animate-pulse rounded-2xl bg-surface" />
                    }
                  >
                    <ApplicationForm />
                  </React.Suspense>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6 lg:col-span-4">
              <Card className="bg-navy text-white">
                <CardContent className="p-6 space-y-4">
                  <ShieldCheck className="h-8 w-8 text-gold-light" />
                  <h3 className="text-lg font-bold">What Happens Next?</h3>
                  <ul className="space-y-2.5 text-sm text-slate-200">
                    <li>1. Our coordinator reviews your selected service &amp; destination.</li>
                    <li>2. We contact you via phone, WhatsApp, or email to confirm your consultation slot.</li>
                    <li>3. You receive a clear checklist or tailored travel options with zero hidden claims.</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 space-y-3">
                  <h3 className="text-base font-bold text-navy">
                    Prefer Speaking Directly?
                  </h3>
                  <p className="text-sm text-slate-600">
                    Call our Bhulta office or message us on WhatsApp during
                    business hours.
                  </p>
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="inline-flex items-center gap-2 text-sm font-bold text-royal hover:underline"
                  >
                    <Phone className="h-4 w-4" />
                    {siteConfig.contact.phoneDisplay}
                  </a>
                  <p className="text-xs text-slate-500">
                    {siteConfig.contact.address}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
