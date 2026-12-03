import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Star, Users } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatBdtPrice } from "@/data/bangladesh-tours";
import type { DomesticTourPackage } from "@/types";
import { cn } from "@/lib/utils";

interface DomesticPackageCardProps {
  pkg: DomesticTourPackage;
  viewMode?: "grid" | "list";
}

export function DomesticPackageCard({
  pkg,
  viewMode = "grid",
}: DomesticPackageCardProps) {
  const isList = viewMode === "list";

  return (
    <Card
      className={cn(
        "group flex overflow-hidden hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300",
        isList ? "flex-col md:flex-row" : "h-full flex-col"
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-navy shrink-0",
          isList ? "h-56 w-full md:h-auto md:w-72" : "h-52 w-full"
        )}
      >
        <Image
          src={pkg.coverImage}
          alt={pkg.coverAlt}
          fill
          sizes={
            isList
              ? "(max-width: 768px) 100vw, 300px"
              : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          }
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/75 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <Badge variant="gold" className="bg-white/95 text-navy shadow-xs">
            {pkg.category}
          </Badge>
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
          <span className="inline-flex items-center gap-1 font-semibold">
            <MapPin className="h-3.5 w-3.5 text-gold-light" />
            {pkg.destinationName}
          </span>
          <span
            className="inline-flex items-center gap-1 rounded-full bg-navy/85 px-2.5 py-0.5 text-[11px] font-semibold"
            title="Sample Rating"
          >
            <Star className="h-3 w-3 fill-gold text-gold" />
            {pkg.sampleRating.toFixed(1)} (Sample)
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between">
        <CardContent className="space-y-3 pt-5">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1 font-medium text-royal">
              <Clock className="h-3.5 w-3.5" />
              {pkg.duration}
            </span>
            <span>&bull;</span>
            <span className="inline-flex items-center gap-1">
              <Users className="h-3.5 w-3.5 text-gold" />
              {pkg.minTravelers}–{pkg.maxTravelers} Travelers
            </span>
          </div>

          <h3 className="text-lg font-bold leading-snug text-navy group-hover:text-royal transition-colors">
            <Link href={`/domestic-packages/${pkg.slug}`}>{pkg.title}</Link>
          </h3>

          <p className="text-sm leading-relaxed text-slate-600 line-clamp-2">
            {pkg.shortDescription}
          </p>

          <div className="rounded-xl bg-surface px-3.5 py-2.5 flex items-baseline justify-between gap-2">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Demo Price / Person
              </span>
              <p className="text-lg font-extrabold text-navy">
                {formatBdtPrice(pkg.pricePerPerson)}
              </p>
            </div>
            <span className="text-[11px] font-medium text-royal">
              Inquiry-based
            </span>
          </div>
        </CardContent>

        <CardFooter className="grid grid-cols-2 gap-2.5 pt-2">
          <Button asChild variant="outline" size="sm" className="w-full">
            <Link href={`/domestic-packages/${pkg.slug}`}>View Details</Link>
          </Button>
          <Button asChild variant="gold" size="sm" className="w-full">
            <Link href={`/domestic-tours/book?package=${pkg.slug}`}>
              Book Now
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </CardFooter>
      </div>
    </Card>
  );
}
