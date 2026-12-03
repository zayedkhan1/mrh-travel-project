import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Placeholder Terms & Conditions for MRH Global Travel. Review and customize before final publication.",
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal Information"
        title="Terms & Conditions"
        description="General service terms governing consultancy inquiries, documentation guidance, and website usage for MRH Global Travel."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
      />

      <section className="bg-surface py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-8 sm:p-10 space-y-6 text-sm leading-relaxed text-slate-700">
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
                <strong>Placeholder Legal Content Notice:</strong> These Terms &amp;
                Conditions are editable draft content and should be reviewed and
                approved by {siteConfig.companyName} before final publication.
              </div>

              <div className="space-y-2">
                <h2 className="text-lg font-bold text-navy">
                  1. Scope of Consultancy Services
                </h2>
                <p>
                  {siteConfig.companyName} provides travel planning, Hajj &amp;
                  Umrah coordination, student consultancy, air ticketing inquiry
                  support, and visa documentation guidance.
                </p>
              </div>

              <div className="space-y-2">
                <h2 className="text-lg font-bold text-navy">
                  2. No Guarantee of Visa or Admission Outcomes
                </h2>
                <p>{siteConfig.disclaimers.visa}</p>
              </div>

              <div className="space-y-2">
                <h2 className="text-lg font-bold text-navy">
                  3. Accuracy of Client Information
                </h2>
                <p>
                  Clients are responsible for ensuring that all passports,
                  academic records, financial statements, and personal details
                  provided for consultancy or ticketing are genuine and accurate.
                </p>
              </div>

              <div className="space-y-2">
                <h2 className="text-lg font-bold text-navy">
                  4. Airline &amp; Third-Party Policies
                </h2>
                <p>
                  Flight reservations, baggage allowances, date changes, and
                  refunds are subject to the fare rules and terms of the
                  respective operating airlines.
                </p>
              </div>

              <div className="space-y-2">
                <h2 className="text-lg font-bold text-navy">
                  5. Contact Information
                </h2>
                <p>
                  Questions regarding these terms may be directed to{" "}
                  {siteConfig.companyName}, {siteConfig.contact.address} or{" "}
                  <a
                    href={siteConfig.contact.emailHref}
                    className="font-semibold text-royal hover:underline"
                  >
                    {siteConfig.contact.email}
                  </a>
                  .
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
