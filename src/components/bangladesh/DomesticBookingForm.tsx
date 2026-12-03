"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Controller, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckCircle2,
  Info,
  MessageCircle,
  Send,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { bangladeshPackagesData } from "@/data/bangladesh-packages";
import { bangladeshDestinationsData } from "@/data/bangladesh-destinations";
import {
  buildBookingWhatsAppUrl,
  formatBdtPrice,
} from "@/data/bangladesh-tours";
import { siteConfig } from "@/config/site";
import type { DomesticTourBooking } from "@/types";

const bookingSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().min(7, "Please enter a valid phone or WhatsApp number."),
  packageSlug: z.string().min(1, "Please select a tour package."),
  destinationName: z.string().min(1, "Please select a destination."),
  travelDate: z.string().min(1, "Please choose your preferred travel date."),
  adults: z.number().min(1, "At least 1 adult is required.").max(100),
  children: z.number().min(0).max(50),
  specialRequests: z.string().optional(),
  additionalMessage: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

interface ConfirmedBookingState {
  bookingReference: string;
  fullName: string;
  email: string;
  phone: string;
  packageTitle: string;
  destinationName: string;
  travelDate: string;
  adults: number;
  children: number;
  totalTravelers: number;
  estimatedAmount: number;
}

function generateBookingReference(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `MRH-BD-${y}${m}${d}-${rand}`;
}

function saveBookingToLocalStorage(
  values: BookingFormValues,
  pkg: (typeof bangladeshPackagesData)[number]
): ConfirmedBookingState {
  const reference = generateBookingReference();
  const travelers = values.adults + values.children;
  const total =
    values.adults * pkg.pricePerPerson +
    values.children * pkg.childPricePerPerson;

  const record: DomesticTourBooking = {
    id: `bk-local-${reference}`,
    bookingReference: reference,
    fullName: values.fullName,
    email: values.email,
    phone: values.phone,
    packageId: pkg.id,
    packageTitle: pkg.title,
    destinationName: values.destinationName,
    travelDate: values.travelDate,
    adults: values.adults,
    children: values.children,
    totalTravelers: travelers,
    estimatedAmount: total,
    specialRequests: values.specialRequests,
    additionalMessage: values.additionalMessage,
    status: "NEW",
    createdAt: new Date().toISOString(),
  };

  try {
    const existingRaw = window.localStorage.getItem("mrh_demo_domestic_bookings");
    const existing = existingRaw
      ? (JSON.parse(existingRaw) as DomesticTourBooking[])
      : [];
    window.localStorage.setItem(
      "mrh_demo_domestic_bookings",
      JSON.stringify([record, ...existing])
    );
  } catch {
    // ignore storage errors
  }

  return {
    bookingReference: reference,
    fullName: values.fullName,
    email: values.email,
    phone: values.phone,
    packageTitle: pkg.title,
    destinationName: values.destinationName,
    travelDate: values.travelDate,
    adults: values.adults,
    children: values.children,
    totalTravelers: travelers,
    estimatedAmount: total,
  };
}

export function DomesticBookingForm() {
  const searchParams = useSearchParams();
  const packageParam = searchParams.get("package") || "";
  const destinationParam = searchParams.get("destination") || "";

  const matchedPkg =
    bangladeshPackagesData.find((p) => p.slug === packageParam) ||
    bangladeshPackagesData.find((p) => p.destinationSlug === destinationParam) ||
    bangladeshPackagesData[0];

  const matchedDest =
    bangladeshDestinationsData.find((d) => d.slug === destinationParam) ||
    bangladeshDestinationsData.find(
      (d) => d.slug === matchedPkg?.destinationSlug
    );

  const [confirmed, setConfirmed] = React.useState<ConfirmedBookingState | null>(
    null
  );

  const {
    register,
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      packageSlug: matchedPkg?.slug || bangladeshPackagesData[0].slug,
      destinationName: matchedDest?.name || matchedPkg?.destinationName || "Bandarban",
      adults: 2,
      children: 0,
    },
  });

  const watchedPkgSlug = useWatch({ control, name: "packageSlug" });
  const watchedAdults = useWatch({ control, name: "adults" }) || 0;
  const watchedChildren = useWatch({ control, name: "children" }) || 0;

  const activePackage =
    bangladeshPackagesData.find((p) => p.slug === watchedPkgSlug) ||
    bangladeshPackagesData[0];

  const totalTravelers = Math.max(1, Number(watchedAdults) + Number(watchedChildren));
  const estimatedTotal =
    Number(watchedAdults) * activePackage.pricePerPerson +
    Number(watchedChildren) * activePackage.childPricePerPerson;

  function handlePackageChange(slug: string) {
    setValue("packageSlug", slug);
    const pkg = bangladeshPackagesData.find((p) => p.slug === slug);
    if (pkg) {
      setValue("destinationName", pkg.destinationName);
    }
  }

  function onSubmit(values: BookingFormValues) {
    const pkg =
      bangladeshPackagesData.find((p) => p.slug === values.packageSlug) ||
      activePackage;
    const confirmedState = saveBookingToLocalStorage(values, pkg);
    setConfirmed(confirmedState);
  }

  if (confirmed) {
    const whatsappUrl = buildBookingWhatsAppUrl({
      fullName: confirmed.fullName,
      packageTitle: confirmed.packageTitle,
      destinationName: confirmed.destinationName,
      travelDate: confirmed.travelDate,
      totalTravelers: confirmed.totalTravelers,
      bookingReference: confirmed.bookingReference,
      whatsappNumber: siteConfig.contact.whatsappNumber,
    });

    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-8 sm:p-10 space-y-6">
        <div className="text-center space-y-3">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
            Booking Inquiry Submitted
          </p>
          <h2 className="text-2xl font-bold text-navy sm:text-3xl">
            Thank You, {confirmed.fullName}!
          </h2>
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-slate-700">
            Your Bangladesh domestic tour booking inquiry has been recorded. This
            is an inquiry-based request — our team will contact you shortly via{" "}
            <span className="font-semibold">{confirmed.phone}</span> or{" "}
            <span className="font-semibold">{confirmed.email}</span> to confirm
            transport, accommodation availability, and final arrangements.
          </p>
        </div>

        <div className="mx-auto max-w-xl rounded-2xl border border-emerald-200 bg-white p-6 space-y-3 text-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="text-slate-500">Booking Reference</span>
            <span className="rounded-full bg-navy px-3 py-1 font-mono text-xs font-bold text-gold-light">
              {confirmed.bookingReference}
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">Selected Tour</span>
            <span className="font-semibold text-navy text-right">
              {confirmed.packageTitle}
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">Destination</span>
            <span className="font-semibold text-navy">
              {confirmed.destinationName}
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">Preferred Travel Date</span>
            <span className="font-semibold text-navy">
              {confirmed.travelDate}
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-500">Travelers</span>
            <span className="font-semibold text-navy">
              {confirmed.totalTravelers} ({confirmed.adults} Adults
              {confirmed.children > 0 ? `, ${confirmed.children} Children` : ""})
            </span>
          </div>
          <div className="flex justify-between gap-4 border-t border-slate-100 pt-3">
            <span className="font-semibold text-slate-600">
              Estimated Demo Total
            </span>
            <span className="text-base font-extrabold text-royal">
              {formatBdtPrice(confirmed.estimatedAmount)}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button asChild variant="gold" size="lg">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-4 w-4" />
              Send Details on WhatsApp
            </a>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => {
              reset();
              setConfirmed(null);
            }}
          >
            Submit Another Inquiry
          </Button>
          <Button asChild variant="ghost" size="lg">
            <Link href="/domestic-packages">Browse More Packages</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6 lg:col-span-8"
      >
        {/* Customer Contact */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="bd-book-name">Full Name *</Label>
            <Input
              id="bd-book-name"
              placeholder="Your full name"
              {...register("fullName")}
            />
            {errors.fullName && (
              <p className="text-xs text-red-600">{errors.fullName.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="bd-book-email">Email Address *</Label>
            <Input
              id="bd-book-email"
              type="email"
              placeholder="you@example.com"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-xs text-red-600">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="bd-book-phone">Phone / WhatsApp Number *</Label>
            <Input
              id="bd-book-phone"
              type="tel"
              placeholder="+880 1XXX-XXXXXX"
              {...register("phone")}
            />
            {errors.phone && (
              <p className="text-xs text-red-600">{errors.phone.message}</p>
            )}
          </div>
        </div>

        {/* Package & Destination */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Selected Tour Package *</Label>
            <Controller
              name="packageSlug"
              control={control}
              render={({ field }) => (
                <Select
                  value={field.value}
                  onValueChange={handlePackageChange}
                >
                  <SelectTrigger aria-label="Selected Tour Package">
                    <SelectValue placeholder="Choose a package" />
                  </SelectTrigger>
                  <SelectContent>
                    {bangladeshPackagesData
                      .filter((p) => p.isActive)
                      .map((pkg) => (
                        <SelectItem key={pkg.slug} value={pkg.slug}>
                          {pkg.title}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.packageSlug && (
              <p className="text-xs text-red-600">
                {errors.packageSlug.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label>Destination *</Label>
            <Controller
              name="destinationName"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger aria-label="Destination">
                    <SelectValue placeholder="Select destination" />
                  </SelectTrigger>
                  <SelectContent>
                    {bangladeshDestinationsData.map((dest) => (
                      <SelectItem key={dest.slug} value={dest.name}>
                        {dest.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.destinationName && (
              <p className="text-xs text-red-600">
                {errors.destinationName.message}
              </p>
            )}
          </div>
        </div>

        {/* Date & Travelers */}
        <div className="grid gap-5 sm:grid-cols-4">
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="bd-book-date">Preferred Travel Date *</Label>
            <Input
              id="bd-book-date"
              type="date"
              {...register("travelDate")}
            />
            {errors.travelDate && (
              <p className="text-xs text-red-600">
                {errors.travelDate.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="bd-book-adults">Adults *</Label>
            <Input
              id="bd-book-adults"
              type="number"
              min={1}
              max={100}
              {...register("adults", { valueAsNumber: true })}
            />
            {errors.adults && (
              <p className="text-xs text-red-600">{errors.adults.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="bd-book-children">Children</Label>
            <Input
              id="bd-book-children"
              type="number"
              min={0}
              max={50}
              {...register("children", { valueAsNumber: true })}
            />
          </div>
        </div>

        {/* Auto-calculated Total Travelers indicator */}
        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-surface px-4 py-3 text-sm">
          <span className="inline-flex items-center gap-2 font-semibold text-navy">
            <Users className="h-4 w-4 text-royal" />
            Number of Travelers (Auto-calculated)
          </span>
          <span className="font-bold text-royal">
            {totalTravelers} Travelers
          </span>
        </div>

        <div className="space-y-2">
          <Label htmlFor="bd-book-special">
            Special Requirements (Optional)
          </Label>
          <Input
            id="bd-book-special"
            placeholder="e.g., Couple room, elderly parent ground-floor room, flight add-on, vegetarian meals"
            {...register("specialRequests")}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="bd-book-message">Additional Message (Optional)</Label>
          <Textarea
            id="bd-book-message"
            rows={4}
            placeholder="Share preferred boarding point (Dhaka / Narayanganj) or any custom tour notes..."
            {...register("additionalMessage")}
          />
        </div>

        <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-slate-700">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <p>{siteConfig.disclaimers.domesticTour}</p>
        </div>

        <Button
          type="submit"
          variant="gold"
          size="lg"
          disabled={isSubmitting}
          className="w-full sm:w-auto"
        >
          <Send className="h-4 w-4" />
          Submit Booking Inquiry
        </Button>
      </form>

      {/* Live Demo Price Calculator Summary */}
      <aside className="lg:col-span-4">
        <div className="sticky top-24 rounded-3xl border border-slate-200 bg-navy p-6 text-white shadow-xl space-y-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-gold-light">
              Estimated Summary (Demo Pricing)
            </p>
            <h3 className="mt-1 text-lg font-bold">{activePackage.title}</h3>
            <p className="text-xs text-slate-300">
              {activePackage.destinationName} &bull; {activePackage.duration}
            </p>
          </div>

          <div className="space-y-2.5 border-y border-white/15 py-4 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-300">
                Adults ({watchedAdults} &times;{" "}
                {formatBdtPrice(activePackage.pricePerPerson)})
              </span>
              <span className="font-semibold">
                {formatBdtPrice(
                  Number(watchedAdults) * activePackage.pricePerPerson
                )}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">
                Children ({watchedChildren} &times;{" "}
                {formatBdtPrice(activePackage.childPricePerPerson)})
              </span>
              <span className="font-semibold">
                {formatBdtPrice(
                  Number(watchedChildren) * activePackage.childPricePerPerson
                )}
              </span>
            </div>
          </div>

          <div className="flex items-baseline justify-between">
            <span className="text-sm font-semibold text-slate-200">
              Estimated Demo Total
            </span>
            <span className="text-2xl font-extrabold text-gold-light">
              {formatBdtPrice(estimatedTotal)}
            </span>
          </div>

          <p className="text-[11px] leading-relaxed text-slate-300">
            This calculation uses sample demo package pricing for estimation
            only. Final pricing and hotel/transport availability are confirmed by
            an MRH Global Travel coordinator after reviewing your inquiry.
          </p>
        </div>
      </aside>
    </div>
  );
}
