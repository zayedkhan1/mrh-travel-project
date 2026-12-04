"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { DomesticDestination } from "@/types";
import { cn } from "@/lib/utils";

interface BangladeshDestinationMapProps {
  destinations: DomesticDestination[];
}

export function BangladeshDestinationMap({
  destinations,
}: BangladeshDestinationMapProps) {
  const [selectedSlug, setSelectedSlug] = React.useState<string>(
    destinations[0]?.slug || "coxs-bazar"
  );
  const [regionFilter, setRegionFilter] = React.useState<string>("All");

  const regions = React.useMemo(() => {
    const unique = Array.from(new Set(destinations.map((d) => d.region)));
    return ["All", ...unique];
  }, [destinations]);

  const visibleDestinations = React.useMemo(() => {
    if (regionFilter === "All") return destinations;
    return destinations.filter((d) => d.region === regionFilter);
  }, [destinations, regionFilter]);

  const selected =
    destinations.find((d) => d.slug === selectedSlug) || destinations[0];

  return (
    <div className="space-y-6">
      {/* Region Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {regions.map((reg) => (
          <button
            key={reg}
            type="button"
            onClick={() => {
              setRegionFilter(reg);
              const firstMatch =
                reg === "All"
                  ? destinations[0]
                  : destinations.find((d) => d.region === reg);
              if (firstMatch) setSelectedSlug(firstMatch.slug);
            }}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
              regionFilter === reg
                ? "bg-navy text-white"
                : "bg-white text-slate-700 border border-slate-200 hover:bg-surface"
            )}
          >
            {reg}
          </button>
        ))}
      </div>

      <div className="grid items-stretch gap-8 lg:grid-cols-12">
        {/* Interactive Bangladesh Map Canvas */}
        <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-navy-dark via-navy to-royal/85 p-5 text-white shadow-xl lg:col-span-7">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Compass className="h-4 w-4 text-gold-light" />
              <span className="text-xs font-bold uppercase tracking-wider text-gold-light">
                Interactive Bangladesh Destination Map
              </span>
            </div>
            <span className="text-[11px] text-slate-300">
              Click any pin to preview
            </span>
          </div>

          <div className="relative mx-auto aspect-[4/4.3] w-full max-w-[520px] rounded-2xl border border-white/10 bg-navy-dark/50 p-3">
            {/* Clean SVG Geographic Silhouette of Bangladesh */}
            <svg
              viewBox="0 0 100 100"
              className="h-full w-full"
              role="img"
              aria-label="Interactive map of Bangladesh tourist destinations"
            >
              {/* Subtle lat/lng grid */}
              <g stroke="rgba(255,255,255,0.06)" strokeWidth="0.3">
                <line x1="20" y1="0" x2="20" y2="100" />
                <line x1="40" y1="0" x2="40" y2="100" />
                <line x1="60" y1="0" x2="60" y2="100" />
                <line x1="80" y1="0" x2="80" y2="100" />
                <line x1="0" y1="20" x2="100" y2="20" />
                <line x1="0" y1="40" x2="100" y2="40" />
                <line x1="0" y1="60" x2="100" y2="60" />
                <line x1="0" y1="80" x2="100" y2="80" />
              </g>

              {/* Bangladesh Mainland Silhouette */}
              <path
                d="M22,10 L31,9 L36,15 L44,18 L55,20 L69,20 L82,23 L84,31 L77,37 L74,47 L69,51 L71,59 L76,52 L83,50 L90,54 L88,65 L92,76 L88,88 L85,93 L80,82 L76,74 L68,75 L64,82 L55,83 L47,87 L39,85 L29,82 L24,74 L27,63 L20,54 L17,44 L19,35 L15,24 L19,15 Z"
                fill="rgba(14, 165, 233, 0.34)"
                stroke="#C9A227"
                strokeWidth="0.7"
                strokeLinejoin="round"
              />

              {/* Major River System Lines (Jamuna-Padma-Meghna stylized) */}
              <path
                d="M36,16 Q42,35 48,48 T63,76"
                fill="none"
                stroke="rgba(147, 197, 253, 0.35)"
                strokeWidth="0.7"
                strokeDasharray="1.5 1.2"
              />
              <path
                d="M20,38 Q35,44 48,48"
                fill="none"
                stroke="rgba(147, 197, 253, 0.35)"
                strokeWidth="0.6"
                strokeDasharray="1.5 1.2"
              />
              <path
                d="M72,26 Q64,42 58,58"
                fill="none"
                stroke="rgba(147, 197, 253, 0.35)"
                strokeWidth="0.6"
                strokeDasharray="1.5 1.2"
              />

              {/* Dhaka Hub Reference Marker */}
              <circle cx="51" cy="48" r="1.4" fill="#FFFFFF" opacity="0.8" />
              <text
                x="53.5"
                y="49"
                fontSize="2.8"
                fill="#E2E8F0"
                fontWeight="600"
              >
                Dhaka / Narayanganj
              </text>

              {/* Bay of Bengal label */}
              <text
                x="53"
                y="95"
                fontSize="2.8"
                fill="rgba(226,232,240,0.6)"
                letterSpacing="0.5"
              >
                BAY OF BENGAL
              </text>
            </svg>

            {/* Clickable Destination Pins */}
            {visibleDestinations.map((dest) => {
              const isSelected = dest.slug === selected.slug;
              return (
                <button
                  key={dest.slug}
                  type="button"
                  onClick={() => setSelectedSlug(dest.slug)}
                  style={{
                    left: `${dest.mapPosition.x}%`,
                    top: `${dest.mapPosition.y}%`,
                  }}
                  aria-label={`Select ${dest.name}`}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none cursor-pointer"
                >
                  <span
                    className={cn(
                      "flex h-6 w-6 items-center justify-center rounded-full border-2 shadow-md transition-all duration-200",
                      isSelected
                        ? "scale-125 border-white bg-gold text-navy ring-4 ring-gold/40 z-20"
                        : "border-white/90 bg-royal text-white hover:scale-115 hover:bg-gold hover:text-navy"
                    )}
                  >
                    <MapPin className="h-3.5 w-3.5" />
                  </span>
                  <span
                    className={cn(
                      "pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-md px-1.5 py-0.5 text-[10px] font-semibold shadow-sm transition-opacity",
                      isSelected
                        ? "bg-gold text-navy opacity-100 z-30"
                        : "bg-navy-dark/90 text-white opacity-0 group-hover:opacity-100 z-20"
                    )}
                  >
                    {dest.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Marker Detail Panel + Quick Selector List */}
        <div className="flex flex-col justify-between gap-5 lg:col-span-5">
          <Card className="overflow-hidden border-slate-200 shadow-lg">
            <div className="relative h-56 w-full bg-navy">
              <Image
                src={selected.coverImage}
                alt={selected.coverAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-transparent" />
              <div className="absolute left-4 top-4">
                <Badge variant="gold" className="bg-white/95 text-navy">
                  {selected.region}
                </Badge>
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-xs font-semibold text-gold-light">
                  {selected.district}
                </p>
                <h3 className="text-2xl font-bold">{selected.name}</h3>
              </div>
            </div>

            <CardContent className="p-6 space-y-4">
              <p className="text-sm leading-relaxed text-slate-600">
                {selected.shortDescription}
              </p>
              <div className="grid grid-cols-2 gap-3 rounded-xl bg-surface p-3 text-xs">
                <div>
                  <span className="font-semibold text-slate-500">
                    Best Season
                  </span>
                  <p className="mt-0.5 font-bold text-navy line-clamp-1">
                    {selected.bestTimeToVisit}
                  </p>
                </div>
                <div>
                  <span className="font-semibold text-slate-500">
                    Recommended
                  </span>
                  <p className="mt-0.5 font-bold text-navy">
                    {selected.recommendedDuration}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <Button asChild variant="default" className="flex-1">
                  <Link href={`/bangladesh-tours/${selected.slug}`}>
                    Explore {selected.name}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href={`/domestic-packages?destination=${selected.slug}`}>
                    View Packages
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Clickable Chips for Mobile/Accessibility */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              Select Destination Marker ({visibleDestinations.length})
            </p>
            <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto">
              {visibleDestinations.map((dest) => (
                <button
                  key={dest.slug}
                  type="button"
                  onClick={() => setSelectedSlug(dest.slug)}
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer",
                    dest.slug === selected.slug
                      ? "bg-royal text-white"
                      : "bg-surface text-slate-700 hover:bg-slate-200"
                  )}
                >
                  {dest.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
