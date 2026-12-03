import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { DomesticDestination } from "@/types";

interface DomesticDestinationCardProps {
  destination: DomesticDestination;
}

export function DomesticDestinationCard({
  destination,
}: DomesticDestinationCardProps) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
      <div className="relative h-48 w-full overflow-hidden bg-navy">
        <Image
          src={destination.coverImage}
          alt={destination.coverAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/85 via-navy/25 to-transparent" />
        <div className="absolute left-3 top-3">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-navy shadow-xs">
            <MapPin className="h-3 w-3 text-royal" />
            {destination.district}
          </span>
        </div>
        <div className="absolute bottom-3 left-4 right-4 text-white">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-light">
            {destination.region}
          </p>
          <h3 className="text-lg font-bold tracking-tight">{destination.name}</h3>
        </div>
      </div>

      <CardContent className="flex-1 pt-4">
        <p className="text-sm leading-relaxed text-slate-600 line-clamp-3">
          {destination.shortDescription}
        </p>
      </CardContent>

      <CardFooter>
        <Button
          asChild
          variant="outline"
          size="sm"
          className="w-full justify-between group-hover:border-royal group-hover:text-royal"
        >
          <Link href={`/bangladesh-tours/${destination.slug}`}>
            Explore Details
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
