import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { DestinationItem } from "@/types";

interface DestinationCardProps {
  destination: DestinationItem;
  showCategories?: boolean;
  ctaLabel?: string;
}

export function DestinationCard({
  destination,
  showCategories = false,
  ctaLabel = "Explore",
}: DestinationCardProps) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
      <div className="relative h-48 w-full overflow-hidden bg-navy">
        <Image
          src={destination.image}
          alt={destination.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-navy/20 to-transparent" />
        <div className="absolute left-3 top-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-navy shadow-xs">
            <MapPin className="h-3 w-3 text-royal" />
            {destination.region}
          </span>
        </div>
        <div className="absolute bottom-3 left-4 right-4 flex items-center gap-2.5 text-white">
          <span className="text-2xl leading-none" role="img" aria-label={`${destination.name} flag`}>
            {destination.flag}
          </span>
          <h3 className="text-lg font-bold tracking-tight">{destination.name}</h3>
        </div>
      </div>

      <CardContent className="flex-1 space-y-3 pt-4">
        <p className="text-sm leading-relaxed text-slate-600">
          {destination.summary}
        </p>
        {showCategories && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {destination.visaCategories.map((cat) => (
              <Badge key={cat} variant="royal" className="text-[11px]">
                {cat}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>

      <CardFooter>
        <Button asChild variant="outline" size="sm" className="w-full justify-between group-hover:border-royal group-hover:text-royal">
          <Link href={`/destinations/${destination.slug}`}>
            {ctaLabel}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
