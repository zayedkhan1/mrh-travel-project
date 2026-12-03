"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import {
  Filter,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DomesticPackageCard } from "@/components/bangladesh/DomesticPackageCard";
import { domesticTourCategories } from "@/data/bangladesh-tours";
import { bangladeshDestinationsData } from "@/data/bangladesh-destinations";
import type { DomesticTourPackage } from "@/types";
import { cn } from "@/lib/utils";

interface PackageListingExplorerProps {
  packages: DomesticTourPackage[];
}

export function PackageListingExplorer({
  packages,
}: PackageListingExplorerProps) {
  const searchParams = useSearchParams();
  const initialDest = searchParams.get("destination") || "";
  const initialCat = searchParams.get("category") || "All";
  const initialTravelers = searchParams.get("travelers") || "all";

  const [query, setQuery] = React.useState(() => {
    if (!initialDest) return "";
    const match = bangladeshDestinationsData.find((d) => d.slug === initialDest);
    return match ? match.name : initialDest;
  });
  const [selectedCategory, setSelectedCategory] = React.useState(initialCat);
  const [priceRange, setPriceRange] = React.useState("all");
  const [durationFilter, setDurationFilter] = React.useState("all");
  const [travelersFilter, setTravelersFilter] = React.useState(initialTravelers);
  const [sortBy, setSortBy] = React.useState("popularity");
  const [viewMode, setViewMode] = React.useState<"grid" | "list">("grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = React.useState(false);

  function resetFilters() {
    setQuery("");
    setSelectedCategory("All");
    setPriceRange("all");
    setDurationFilter("all");
    setTravelersFilter("all");
    setSortBy("popularity");
  }

  const filteredPackages = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const minGroup =
      travelersFilter !== "all" ? Number.parseInt(travelersFilter, 10) : null;

    const list = packages.filter((pkg) => {
      if (!pkg.isActive) return false;

      const matchesQuery =
        !q ||
        pkg.title.toLowerCase().includes(q) ||
        pkg.destinationName.toLowerCase().includes(q) ||
        pkg.destinationSlug.toLowerCase().includes(q) ||
        pkg.category.toLowerCase().includes(q);

      const matchesCategory =
        selectedCategory === "All" || pkg.category === selectedCategory;

      let matchesPrice = true;
      if (priceRange === "under-5500") matchesPrice = pkg.pricePerPerson < 5500;
      else if (priceRange === "5500-8000")
        matchesPrice = pkg.pricePerPerson >= 5500 && pkg.pricePerPerson <= 8000;
      else if (priceRange === "above-8000")
        matchesPrice = pkg.pricePerPerson > 8000;

      let matchesDuration = true;
      if (durationFilter === "2d") matchesDuration = pkg.durationDays === 2;
      else if (durationFilter === "3d") matchesDuration = pkg.durationDays >= 3;

      const matchesTravelers =
        minGroup === null ||
        (pkg.minTravelers <= minGroup && pkg.maxTravelers >= minGroup);

      return (
        matchesQuery &&
        matchesCategory &&
        matchesPrice &&
        matchesDuration &&
        matchesTravelers
      );
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.pricePerPerson - b.pricePerPerson;
        case "price-desc":
          return b.pricePerPerson - a.pricePerPerson;
        case "duration-asc":
          return a.durationDays - b.durationDays;
        case "duration-desc":
          return b.durationDays - a.durationDays;
        case "popularity":
        default:
          return b.sampleRating * b.sampleReviewCount - a.sampleRating * a.sampleReviewCount;
      }
    });
  }, [
    packages,
    query,
    selectedCategory,
    priceRange,
    durationFilter,
    travelersFilter,
    sortBy,
  ]);

  const filterSidebarContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-base font-bold text-navy">
          <Filter className="h-4 w-4 text-royal" />
          Filter Packages
        </h2>
        <button
          type="button"
          onClick={resetFilters}
          className="inline-flex items-center gap-1 text-xs font-semibold text-royal hover:underline cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      {/* Category Filter */}
      <div className="space-y-2.5">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Tour Category
        </p>
        <div className="space-y-1.5">
          {["All", ...domesticTourCategories.map((c) => c.name)].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer",
                selectedCategory === cat
                  ? "bg-navy text-white"
                  : "bg-surface text-slate-700 hover:bg-slate-200"
              )}
            >
              <span>{cat}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Demo Price Range
        </p>
        <Select value={priceRange} onValueChange={setPriceRange}>
          <SelectTrigger aria-label="Filter by price range">
            <SelectValue placeholder="All Budgets" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Budgets</SelectItem>
            <SelectItem value="under-5500">Under BDT 5,500</SelectItem>
            <SelectItem value="5500-8000">BDT 5,500 – 8,000</SelectItem>
            <SelectItem value="above-8000">Above BDT 8,000</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Duration */}
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Tour Duration
        </p>
        <Select value={durationFilter} onValueChange={setDurationFilter}>
          <SelectTrigger aria-label="Filter by duration">
            <SelectValue placeholder="Any Duration" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any Duration</SelectItem>
            <SelectItem value="2d">2 Days / 1 Night</SelectItem>
            <SelectItem value="3d">3 Days / 2 Nights</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Number of Travelers */}
      <div className="space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Travelers Fit
        </p>
        <Select value={travelersFilter} onValueChange={setTravelersFilter}>
          <SelectTrigger aria-label="Filter by travelers">
            <SelectValue placeholder="Any Group Size" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any Group Size</SelectItem>
            <SelectItem value="2">2 Travelers</SelectItem>
            <SelectItem value="4">4 Travelers</SelectItem>
            <SelectItem value="6">6+ Travelers</SelectItem>
            <SelectItem value="10">10+ Group</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block lg:col-span-3">
        <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          {filterSidebarContent}
        </div>
      </aside>

      {/* Main Content */}
      <div className="space-y-6 lg:col-span-9">
        {/* Top Toolbar */}
        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by destination (e.g., Sajek, Bandarban, Sylhet)..."
              aria-label="Search tour packages by destination"
              className="pl-10 pr-9"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear package search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setMobileFiltersOpen(true)}
              className="lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </Button>

            <div className="w-44">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger aria-label="Sort packages" className="h-9 text-xs">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popularity">Sort: Popularity</SelectItem>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                  <SelectItem value="duration-asc">Duration: Shortest</SelectItem>
                  <SelectItem value="duration-desc">Duration: Longest</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="inline-flex rounded-full border border-slate-200 bg-surface p-0.5">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-label="Grid view"
                className={cn(
                  "rounded-full p-2 transition-colors cursor-pointer",
                  viewMode === "grid"
                    ? "bg-navy text-white"
                    : "text-slate-600 hover:text-navy"
                )}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                aria-label="List view"
                className={cn(
                  "rounded-full p-2 transition-colors cursor-pointer",
                  viewMode === "list"
                    ? "bg-navy text-white"
                    : "text-slate-600 hover:text-navy"
                )}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between text-xs text-slate-600">
          <p>
            Showing <span className="font-bold text-navy">{filteredPackages.length}</span>{" "}
            sample tour packages
          </p>
          {selectedCategory !== "All" && (
            <span className="rounded-full bg-gold/15 px-3 py-1 font-semibold text-navy">
              {selectedCategory}
            </span>
          )}
        </div>

        {/* Packages Grid / List */}
        {filteredPackages.length > 0 ? (
          <div
            className={cn(
              viewMode === "grid"
                ? "grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
                : "space-y-5"
            )}
          >
            {filteredPackages.map((pkg) => (
              <DomesticPackageCard
                key={pkg.id}
                pkg={pkg}
                viewMode={viewMode}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center space-y-3">
            <p className="text-base font-bold text-navy">
              No tour packages match your selected filters.
            </p>
            <p className="text-sm text-slate-600">
              Try resetting filters or submit a custom Bangladesh tour inquiry.
            </p>
            <Button type="button" variant="outline" onClick={resetFilters}>
              Reset All Filters
            </Button>
          </div>
        )}
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-navy-dark/60 backdrop-blur-xs"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 ml-auto flex h-full w-80 max-w-full flex-col overflow-y-auto bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
              <span className="text-sm font-bold text-navy">Filter Tours</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filter drawer"
                className="rounded-full p-1.5 text-slate-500 hover:bg-surface cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {filterSidebarContent}
            <Button
              type="button"
              variant="gold"
              className="mt-6 w-full"
              onClick={() => setMobileFiltersOpen(false)}
            >
              Show {filteredPackages.length} Results
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
