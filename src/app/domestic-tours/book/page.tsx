import * as React from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { Card, CardContent } from "@/components/ui/card";
import { DomesticBookingForm } from "@/components/bangladesh/DomesticBookingForm";
import { imageConfig } from "@/config/images";

export const metadata: Metadata = {
  title: "Book Domestic Tour Inquiry — Bangladesh Tours",
  description:
    "Submit your Bangladesh domestic tour booking inquiry with MRH Global Travel. Select your package, preferred dates, and group size.",
};

export default function DomesticTourBookingPage() {
  return (
    <>
      <PageHero
        eyebrow="Bangladesh Tour Inquiry"
        title="Domestic Tour Booking Inquiry"
        description="Complete the form below to submit your booking inquiry. Our coordinators will contact you promptly to confirm transport, stays, and final pricing."
        image={imageConfig.hero.bangladeshTours}
        imageAlt="Bangladesh tour booking consultation"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Bangladesh Tours", href: "/bangladesh-tours" },
          { label: "Tour Packages", href: "/domestic-packages" },
          { label: "Book Inquiry" },
        ]}
      />

      <section className="bg-surface py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Card>
            <CardContent className="p-6 sm:p-10 space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-navy">
                  Traveler &amp; Tour Details
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Your selected tour package and estimated demo pricing update
                  automatically as you adjust traveler counts.
                </p>
              </div>

              <React.Suspense
                fallback={
                  <div className="h-96 animate-pulse rounded-2xl bg-surface" />
                }
              >
                <DomesticBookingForm />
              </React.Suspense>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
