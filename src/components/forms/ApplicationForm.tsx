"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { Controller, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Calendar, CheckCircle2, Info, Send } from "lucide-react";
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
import { servicesData } from "@/data/services";
import { destinationsData } from "@/data/destinations";
import { siteConfig } from "@/config/site";

const applicationSchema = z
  .object({
    fullName: z.string().min(2, "Please enter your full name."),
    email: z.string().email("Please enter a valid email address."),
    phone: z.string().min(7, "Please enter a valid phone or WhatsApp number."),
    service: z.string().min(1, "Please select a service."),
    destination: z.string().min(1, "Please specify a destination country."),
    consultationDate: z.string().min(1, "Please choose a preferred consultation date."),
    message: z.string().min(8, "Please include brief details about your inquiry."),
    // Conditional fields
    studyDestination: z.string().optional(),
    studyLevel: z.string().optional(),
    intendedTravelDate: z.string().optional(),
    employmentInquiry: z.string().optional(),
    departureCity: z.string().optional(),
    flightReturnDate: z.string().optional(),
    passengerCount: z.string().optional(),
    journeyType: z.string().optional(),
    travelPeriod: z.string().optional(),
    visaCategory: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.service === "student-consultancy" && !data.studyLevel) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["studyLevel"],
        message: "Please select your intended study level.",
      });
    }
    if (data.service === "hajj-umrah" && !data.journeyType) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["journeyType"],
        message: "Please select your preferred journey type.",
      });
    }
    if (data.service === "air-ticketing" && !data.departureCity) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["departureCity"],
        message: "Please enter your departure city or airport.",
      });
    }
  });

type ApplicationFormValues = z.infer<typeof applicationSchema>;

export function ApplicationForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || "hajj-umrah";
  const initialDestinationParam = searchParams.get("destination") || "";
  const initialNote = searchParams.get("note") || "";

  const matchedDest = destinationsData.find(
    (d) =>
      d.slug === initialDestinationParam ||
      d.name.toLowerCase() === initialDestinationParam.toLowerCase()
  );

  const [submitted, setSubmitted] = React.useState<ApplicationFormValues | null>(
    null
  );

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      service: servicesData.some((s) => s.slug === initialService)
        ? initialService
        : "hajj-umrah",
      destination: matchedDest ? matchedDest.name : initialDestinationParam || "Saudi Arabia",
      studyDestination: matchedDest ? matchedDest.name : "",
      studyLevel: "Bachelor's Degree",
      journeyType: "Umrah",
      passengerCount: "1",
      visaCategory: "Tourist / Visit Visa",
      message: initialNote ? `Inquiry note: ${initialNote}` : "",
    },
  });

  const selectedService = useWatch({ control, name: "service" });

  function onSubmit(values: ApplicationFormValues) {
    setSubmitted(values);
  }

  if (submitted) {
    const serviceLabel =
      servicesData.find((s) => s.slug === submitted.service)?.title ||
      submitted.service;

    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-8 text-center sm:p-10">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">
          Inquiry Submitted Successfully
        </p>
        <h2 className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
          Thank You, {submitted.fullName}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-700">
          We have received your consultation request for{" "}
          <span className="font-semibold text-navy">{serviceLabel}</span> (Destination:{" "}
          <span className="font-semibold text-navy">{submitted.destination}</span>) for{" "}
          <span className="font-semibold text-navy">{submitted.consultationDate}</span>.
          Our team will reach out via {submitted.phone} or {submitted.email}.
        </p>

        <div className="mx-auto mt-6 max-w-lg rounded-2xl border border-emerald-200/80 bg-white p-4 text-left text-xs text-slate-600">
          <p className="font-semibold text-navy">Important Reminder</p>
          <p className="mt-1">{siteConfig.disclaimers.visa}</p>
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button
            type="button"
            variant="royal"
            onClick={() => {
              reset();
              setSubmitted(null);
            }}
          >
            Submit Another Inquiry
          </Button>
          <Button asChild variant="outline">
            <a href={siteConfig.contact.whatsappHref} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Core Applicant Details */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="apply-fullName">Full Name *</Label>
          <Input
            id="apply-fullName"
            placeholder="Enter your full name"
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className="text-xs text-red-600">{errors.fullName.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="apply-email">Email Address *</Label>
          <Input
            id="apply-email"
            type="email"
            placeholder="you@example.com"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="apply-phone">Phone / WhatsApp Number *</Label>
          <Input
            id="apply-phone"
            type="tel"
            placeholder="+880 1XXX-XXXXXX"
            {...register("phone")}
          />
          {errors.phone && (
            <p className="text-xs text-red-600">{errors.phone.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="apply-consultationDate">Preferred Consultation Date *</Label>
          <div className="relative">
            <Input
              id="apply-consultationDate"
              type="date"
              {...register("consultationDate")}
            />
          </div>
          {errors.consultationDate && (
            <p className="text-xs text-red-600">
              {errors.consultationDate.message}
            </p>
          )}
        </div>
      </div>

      {/* Service & Destination */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Service Selection *</Label>
          <Controller
            name="service"
            control={control}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger aria-label="Service Selection">
                  <SelectValue placeholder="Choose a service" />
                </SelectTrigger>
                <SelectContent>
                  {servicesData.map((item) => (
                    <SelectItem key={item.slug} value={item.slug}>
                      {item.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.service && (
            <p className="text-xs text-red-600">{errors.service.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="apply-destination">Destination Country *</Label>
          <Input
            id="apply-destination"
            placeholder="e.g., Saudi Arabia, United Kingdom, Canada"
            {...register("destination")}
          />
          {errors.destination && (
            <p className="text-xs text-red-600">{errors.destination.message}</p>
          )}
        </div>
      </div>

      {/* Dynamic Service-Specific Fields */}
      <div className="rounded-2xl border border-royal/20 bg-surface/70 p-5 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-royal">
          <Calendar className="h-4 w-4 text-gold" />
          <span>Service-Specific Details</span>
        </div>

        {selectedService === "hajj-umrah" && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Preferred Journey Type *</Label>
              <Controller
                name="journeyType"
                control={control}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select journey type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Umrah">Umrah</SelectItem>
                      <SelectItem value="Hajj">Hajj</SelectItem>
                      <SelectItem value="Family Umrah Guidance">
                        Family Umrah Guidance
                      </SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.journeyType && (
                <p className="text-xs text-red-600">{errors.journeyType.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="apply-travelPeriod">Approximate Travel Period</Label>
              <Input
                id="apply-travelPeriod"
                placeholder="e.g., Ramadan / December 2026"
                {...register("travelPeriod")}
              />
            </div>
          </div>
        )}

        {selectedService === "student-consultancy" && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="apply-studyDestination">Preferred Study Destination</Label>
              <Input
                id="apply-studyDestination"
                placeholder="e.g., UK, Canada, Australia, Malaysia"
                {...register("studyDestination")}
              />
            </div>
            <div className="space-y-2">
              <Label>Intended Study Level *</Label>
              <Controller
                name="studyLevel"
                control={control}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Foundation / Diploma">
                        Foundation / Diploma
                      </SelectItem>
                      <SelectItem value="Bachelor's Degree">
                        Bachelor&apos;s Degree
                      </SelectItem>
                      <SelectItem value="Master's Degree">
                        Master&apos;s Degree
                      </SelectItem>
                      <SelectItem value="PhD / Research">PhD / Research</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.studyLevel && (
                <p className="text-xs text-red-600">{errors.studyLevel.message}</p>
              )}
            </div>
          </div>
        )}

        {selectedService === "visit-visa" && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="apply-intendedTravelDate">Intended Travel Date</Label>
              <Input
                id="apply-intendedTravelDate"
                type="date"
                {...register("intendedTravelDate")}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="apply-visitCategory">Visit Purpose</Label>
              <Input
                id="apply-visitCategory"
                placeholder="Tourism, Family Visit, or Business Conference"
                {...register("visaCategory")}
              />
            </div>
          </div>
        )}

        {selectedService === "work-visa" && (
          <div className="space-y-2">
            <Label htmlFor="apply-employmentInquiry">
              Employment-Related Inquiry Details
            </Label>
            <Input
              id="apply-employmentInquiry"
              placeholder="e.g., Occupation field, existing job offer/permit status, attestation needs"
              {...register("employmentInquiry")}
            />
            <p className="text-xs text-slate-500">
              Note: We provide documentation and visa process guidance only and do not offer fake jobs or guaranteed approvals.
            </p>
          </div>
        )}

        {selectedService === "air-ticketing" && (
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="apply-departureCity">Departure City / Airport *</Label>
              <Input
                id="apply-departureCity"
                placeholder="e.g., Dhaka (DAC)"
                {...register("departureCity")}
              />
              {errors.departureCity && (
                <p className="text-xs text-red-600">
                  {errors.departureCity.message}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="apply-intendedDate">Departure Date</Label>
              <Input
                id="apply-intendedDate"
                type="date"
                {...register("intendedTravelDate")}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="apply-returnDate">Return Date (Optional)</Label>
              <Input
                id="apply-returnDate"
                type="date"
                {...register("flightReturnDate")}
              />
            </div>
            <div className="space-y-2 sm:col-span-3">
              <Label htmlFor="apply-passengerCount">Number of Passengers &amp; Cabin Class</Label>
              <Input
                id="apply-passengerCount"
                placeholder="e.g., 2 Adults, Economy Class"
                {...register("passengerCount")}
              />
            </div>
          </div>
        )}

        {selectedService === "visa-processing" && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="apply-visaCategory">Visa Category</Label>
              <Input
                id="apply-visaCategory"
                placeholder="e.g., Tourist, Business, Family, Transit"
                {...register("visaCategory")}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="apply-visaTravelDate">Target Travel Date</Label>
              <Input
                id="apply-visaTravelDate"
                type="date"
                {...register("intendedTravelDate")}
              />
            </div>
          </div>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="apply-message">Additional Details / Message *</Label>
        <Textarea
          id="apply-message"
          rows={4}
          placeholder="Share any relevant background, number of travelers, or specific questions for our consultant..."
          {...register("message")}
        />
        {errors.message && (
          <p className="text-xs text-red-600">{errors.message.message}</p>
        )}
      </div>

      <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-surface p-3.5 text-xs text-slate-600">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-royal" />
        <p>{siteConfig.disclaimers.visa}</p>
      </div>

      <Button type="submit" variant="gold" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        <Send className="h-4 w-4" />
        Submit Consultation Request
      </Button>
    </form>
  );
}
