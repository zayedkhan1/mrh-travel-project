"use client";

import * as React from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { DestinationCard } from "@/components/shared/DestinationCard";
import type { DestinationItem } from "@/types";
import { cn } from "@/lib/utils";

interface DestinationsDirectoryProps {
  destinations: DestinationItem[];
}

export function DestinationsDirectory({
  destinations,
}: DestinationsDirectoryProps) {
  const [query, setQuery] = React.useState("");
  const [regionFilter, setRegionFilter] = React.useState("All");

  const regions = React.useMemo(() => {
    const unique = Array.from(new Set(destinations.map((d) => d.region)));
    return ["All", ...unique];
  }, [destinations]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return destinations.filter((dest) => {
      const matchesRegion =
        regionFilter === "All" || dest.region === regionFilter;
      const matchesQuery =
        !q ||
        dest.name.toLowerCase().includes(q) ||
        dest.region.toLowerCase().includes(q) ||
        dest.visaCategories.some((c) => c.toLowerCase().includes(q)) ||
        dest.popularCities.some((city) => city.toLowerCase().includes(q));
      return matchesRegion && matchesQuery;
    });
  }, [destinations, query, regionFilter]);

  return (
    <div className="space-y-8">
      {/* Search & Region Filter Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search country, city, or visa category..."
            aria-label="Search destinations"
            className="pl-10 pr-9"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {regions.map((region) => (
            <button
              key={region}
              type="button"
              onClick={() => setRegionFilter(region)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                regionFilter === region
                  ? "bg-navy text-white"
                  : "bg-surface text-slate-700 hover:bg-slate-200"
              )}
            >
              {region}
            </button>
          ))}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((dest) => (
            <DestinationCard
              key={dest.slug}
              destination={dest}
              showCategories
              ctaLabel="Learn More"
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-surface/60 p-12 text-center">
          <p className="text-base font-semibold text-navy">
            No matching destinations found for &ldquo;{query}&rdquo;.
          </p>
          <p className="mt-1 text-sm text-slate-600">
            We still provide Worldwide Visa Processing guidance for additional
            countries. Contact our team directly for tailored support.
          </p>
        </div>
      )}
    </div>
  );
}
