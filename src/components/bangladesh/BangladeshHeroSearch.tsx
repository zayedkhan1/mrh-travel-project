"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Calendar, Compass, MapPin, Search, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { bangladeshDestinationsData } from "@/data/bangladesh-destinations";
import { domesticTourCategories } from "@/data/bangladesh-tours";

export function BangladeshHeroSearch() {
  const router = useRouter();
  const [destination, setDestination] = React.useState("all");
  const [travelDate, setTravelDate] = React.useState("");
  const [travelers, setTravelers] = React.useState("2");
  const [category, setCategory] = React.useState("all");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination && destination !== "all") params.set("destination", destination);
    if (travelDate) params.set("date", travelDate);
    if (travelers) params.set("travelers", travelers);
    if (category && category !== "all") params.set("category", category);
    router.push(`/domestic-packages?${params.toString()}`);
  }

  return (
    <div className="rounded-3xl border border-white/20 bg-white/95 p-5 text-slate-900 shadow-2xl backdrop-blur-md sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-royal">
            Domestic Tour Finder
          </p>
          <h2 className="text-lg font-bold text-navy">
            Search Bangladesh Destinations &amp; Tour Packages
          </h2>
        </div>
        <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-navy">
          Demo Itineraries &amp; Inquiries
        </span>
      </div>

      <form onSubmit={handleSearch} className="grid gap-3 md:grid-cols-12">
        <div className="md:col-span-3">
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-600">
            <MapPin className="h-3.5 w-3.5 text-royal" />
            Destination
          </label>
          <Select value={destination} onValueChange={setDestination}>
            <SelectTrigger aria-label="Destination">
              <SelectValue placeholder="All Destinations" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Bangladesh Destinations</SelectItem>
              {bangladeshDestinationsData.map((dest) => (
                <SelectItem key={dest.slug} value={dest.slug}>
                  {dest.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="bd-hero-date"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-600"
          >
            <Calendar className="h-3.5 w-3.5 text-royal" />
            Travel Date
          </label>
          <input
            id="bd-hero-date"
            type="date"
            value={travelDate}
            onChange={(e) => setTravelDate(e.target.value)}
            className="flex h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-royal"
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-600">
            <Users className="h-3.5 w-3.5 text-royal" />
            Travelers
          </label>
          <Select value={travelers} onValueChange={setTravelers}>
            <SelectTrigger aria-label="Number of travelers">
              <SelectValue placeholder="Travelers" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 Traveler</SelectItem>
              <SelectItem value="2">2 Travelers</SelectItem>
              <SelectItem value="4">4 Travelers</SelectItem>
              <SelectItem value="6">6+ Group</SelectItem>
              <SelectItem value="10">10+ Family / Team</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="md:col-span-2">
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-600">
            <Compass className="h-3.5 w-3.5 text-royal" />
            Tour Category
          </label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger aria-label="Tour Category">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {domesticTourCategories.map((cat) => (
                <SelectItem key={cat.name} value={cat.name}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-end md:col-span-2">
          <Button type="submit" variant="gold" className="h-11 w-full">
            <Search className="h-4 w-4" />
            Explore Tours
          </Button>
        </div>
      </form>
    </div>
  );
}
