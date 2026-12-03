import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Info, MapPin } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { ConsultationCTA } from "@/components/shared/ConsultationCTA";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { destinationsData, getDestinationBySlug } from "@/data/destinations";
import { siteConfig } from "@/config/site";

export async function generateStaticParams() {
  return destinationsData.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) {
    return { title: "Destination Not Found" };
  }
  return {
    title: `${destination.name} Travel & Visa Guidance`,
    description: destination.summary,
  };
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) {
    notFound();
  }

  return (
    <>
      <PageHero
        eyebrow={`${destination.region} • Destination Guide`}
        title={`${destination.flag} ${destination.name}`}
        description={destination.summary}
        image={destination.image}
        imageAlt={destination.imageAlt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Destinations", href: "/destinations" },
          { label: destination.name },
        ]}
      >
        <div className="flex flex-wrap gap-3 pt-2">
          <Button asChild variant="gold">
            <Link href={`/apply?destination=${destination.slug}`}>
              Inquire About {destination.name}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline-light">
            <Link href="/destinations">All Destinations</Link>
          </Button>
        </div>
      </PageHero>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <Card>
                <CardContent className="p-7 space-y-5">
                  <h2 className="text-2xl font-bold text-navy">
                    How MRH Global Travel Assists for {destination.name}
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {destination.processingNote}
                  </p>
                  <ul className="space-y-3">
                    {destination.consultancySupport.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 text-xs leading-relaxed text-slate-700">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <p>{siteConfig.disclaimers.visa}</p>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <Card className="overflow-hidden">
                <div className="relative h-56 w-full">
                  <Image
                    src={destination.image}
                    alt={destination.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-6 space-y-5">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-navy">
                      Visa Categories Covered
                    </h3>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {destination.visaCategories.map((cat) => (
                        <Badge key={cat} variant="royal">
                          {cat}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-navy">
                      Key Cities
                    </h3>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {destination.popularCities.map((city) => (
                        <span
                          key={city}
                          className="inline-flex items-center gap-1 rounded-full bg-surface px-3 py-1 text-xs font-medium text-slate-700"
                        >
                          <MapPin className="h-3 w-3 text-gold" />
                          {city}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Button asChild variant="default" className="w-full">
                    <Link href={`/apply?destination=${destination.slug}`}>
                      Book {destination.name} Consultation
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <ConsultationCTA />
    </>
  );
}
