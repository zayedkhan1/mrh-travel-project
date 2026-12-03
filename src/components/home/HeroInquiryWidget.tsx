"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Compass, MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { servicesData } from "@/data/services";
import { destinationsData } from "@/data/destinations";

export function HeroInquiryWidget() {
  const router = useRouter();
  const [selectedService, setSelectedService] = React.useState<string>("hajj-umrah");
  const [selectedDestination, setSelectedDestination] = React.useState<string>("saudi-arabia");
  const [notes, setNotes] = React.useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (selectedService) params.set("service", selectedService);
    if (selectedDestination) params.set("destination", selectedDestination);
    if (notes.trim()) params.set("note", notes.trim());
    router.push(`/apply?${params.toString()}`);
  }

  return (
    <div className="rounded-3xl border border-white/20 bg-white/95 p-5 text-slate-900 shadow-2xl backdrop-blur-md sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-royal">
            Quick Consultation Inquiry
          </p>
          <h2 className="text-lg font-bold text-navy">
            Plan Your Next Step With Us
          </h2>
        </div>
        <span className="hidden rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-navy sm:inline-flex">
          Free Initial Guidance
        </span>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-3 md:grid-cols-12">
        <div className="md:col-span-4">
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-600">
            <Compass className="h-3.5 w-3.5 text-royal" />
            Select Service
          </label>
          <Select value={selectedService} onValueChange={setSelectedService}>
            <SelectTrigger aria-label="Select Service">
              <SelectValue placeholder="Choose a service" />
            </SelectTrigger>
            <SelectContent>
              {servicesData.map((service) => (
                <SelectItem key={service.slug} value={service.slug}>
                  {service.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="md:col-span-3">
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-600">
            <MapPin className="h-3.5 w-3.5 text-royal" />
            Destination
          </label>
          <Select value={selectedDestination} onValueChange={setSelectedDestination}>
            <SelectTrigger aria-label="Select Destination">
              <SelectValue placeholder="Destination" />
            </SelectTrigger>
            <SelectContent>
              {destinationsData.map((dest) => (
                <SelectItem key={dest.slug} value={dest.slug}>
                  {dest.flag} {dest.name}
                </SelectItem>
              ))}
              <SelectItem value="other">Other Worldwide Destination</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="hero-inquiry-note"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-600"
          >
            <Search className="h-3.5 w-3.5 text-royal" />
            Travel Purpose / Month
          </label>
          <input
            id="hero-inquiry-note"
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g., Sept intake or Umrah"
            className="flex h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-royal"
          />
        </div>

        <div className="flex items-end md:col-span-2">
          <Button type="submit" variant="gold" className="h-11 w-full">
            Start
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </form>
    </div>
  );
}
