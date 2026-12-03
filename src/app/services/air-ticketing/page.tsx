import type { Metadata } from "next";
import { CheckCircle2, Info, Plane, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { FlightInquiryForm } from "@/components/forms/FlightInquiryForm";
import { Card, CardContent } from "@/components/ui/card";
import { imageConfig } from "@/config/images";
import { faqsData } from "@/data/faqs";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Air Ticketing Assistance",
  description:
    "Inquiry-based domestic and international flight reservation assistance from MRH Global Travel. Submit your travel route, dates, and cabin preference.",
};

export default function AirTicketingPage() {
  const ticketFaqs = faqsData.filter((f) => f.category === "Air Ticketing");

  return (
    <>
      <PageHero
        eyebrow="Flight Reservation Support"
        title="Domestic & International Air Ticketing"
        description="Personalized flight routing, multi-city itineraries, student baggage guidance, and family travel coordination — submit your flight inquiry below for tailored options."
        image={imageConfig.services.airTicketing}
        imageAlt="Commercial aircraft above the clouds"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Air Ticketing" },
        ]}
      />

      {/* Inquiry-Based Ticketing Section */}
      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Form */}
            <div className="lg:col-span-8">
              <Card>
                <CardContent className="p-7 sm:p-9 space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-navy">
                      Flight Inquiry Form
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Enter your route, preferred travel dates, passengers, and
                      contact information. Our ticketing desk will reply with
                      verified airline schedules and current fare quotes.
                    </p>
                  </div>

                  <FlightInquiryForm />

                  <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-surface p-4 text-xs leading-relaxed text-slate-600">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                    <p>
                      This is a personalized, inquiry-based air ticketing
                      service. We do not display estimated or cached prices
                      online — our specialists confirm live airline seat
                      availability and exact fare rules directly before booking.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar Highlights */}
            <div className="space-y-6 lg:col-span-4">
              <Card className="bg-navy text-white">
                <CardContent className="p-6 space-y-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/20 text-gold-light">
                    <Plane className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold">
                    Why Book Through Our Ticketing Desk?
                  </h3>
                  <ul className="space-y-2.5 text-sm text-slate-200">
                    {[
                      "Domestic Bangladesh & worldwide international routes",
                      "Transit visa & layover duration checks",
                      "Student extra baggage & flexible fare guidance",
                      "Group and family Umrah flight coordination",
                      "Schedule change & reissue assistance",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 space-y-3">
                  <ShieldCheck className="h-7 w-7 text-royal" />
                  <h3 className="text-base font-bold text-navy">
                    Urgent Travel Inquiry?
                  </h3>
                  <p className="text-sm text-slate-600">
                    Need immediate assistance with an upcoming flight? Call or
                    WhatsApp our ticketing desk directly.
                  </p>
                  <p className="text-sm font-bold text-royal">
                    <a href={siteConfig.contact.phoneHref}>
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Ticketing FAQ"
            title="Common Questions About Air Ticketing"
          />
          <div className="mt-10">
            <FaqAccordion items={ticketFaqs} />
          </div>
        </div>
      </section>
    </>
  );
}
