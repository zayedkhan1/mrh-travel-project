import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Placeholder Privacy Policy for MRH Global Travel website. Review and customize with legal counsel before final publication.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal Information"
        title="Privacy Policy"
        description="How MRH Global Travel collects, uses, and protects inquiry and consultation information submitted through this website."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />

      <section className="bg-surface py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8 sm:p-10 space-y-6 text-sm leading-relaxed text-slate-700">
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
                <strong>Placeholder Legal Content Notice:</strong> This Privacy
                Policy is editable draft content created for initial website
                setup and should be reviewed by {siteConfig.companyName} and legal
                counsel prior to official launch.
              </div>

              <div className="space-y-2">
                <h2 className="text-lg font-bold text-navy">
                  1. Information We Collect
                </h2>
                <p>
                  When you submit a consultation, contact, air ticketing, or
                  newsletter form on {siteConfig.companyName}&apos;s website, we
                  may collect your name, email address, phone number, travel
                  preferences, and inquiry details.
                </p>
              </div>

              <div className="space-y-2">
                <h2 className="text-lg font-bold text-navy">
                  2. How We Use Your Information
                </h2>
                <p>
                  Submitted details are used solely to respond to your travel or
                  consultancy inquiries, provide requested checklists or flight
                  options, schedule consultations, and improve client service.
                </p>
              </div>

              <div className="space-y-2">
                <h2 className="text-lg font-bold text-navy">
                  3. Data Sharing &amp; Confidentiality
                </h2>
                <p>
                  We do not sell personal client information. Information is
                  shared with airlines, authorized application centers, or
                  relevant institutions only when required to process a service
                  you explicitly requested.
                </p>
              </div>

              <div className="space-y-2">
                <h2 className="text-lg font-bold text-navy">
                  4. Contact Regarding Privacy
                </h2>
                <p>
                  If you wish to update or remove inquiry records, contact us at{" "}
                  <a
                    href={siteConfig.contact.emailHref}
                    className="font-semibold text-royal hover:underline"
                  >
                    {siteConfig.contact.email}
                  </a>{" "}
                  or call {siteConfig.contact.phoneDisplay}.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
