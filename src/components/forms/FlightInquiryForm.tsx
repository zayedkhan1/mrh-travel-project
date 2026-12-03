"use client";

import * as React from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Plane, Send } from "lucide-react";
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

const flightInquirySchema = z.object({
  fromLocation: z.string().min(2, "Please enter departure city or airport."),
  toDestination: z.string().min(2, "Please enter arrival city or airport."),
  departureDate: z.string().min(1, "Please select a departure date."),
  returnDate: z.string().optional(),
  passengers: z.string().min(1, "Please specify number of passengers."),
  travelClass: z.string().min(1, "Please select a cabin class."),
  passengerName: z.string().min(2, "Please enter passenger contact name."),
  passengerEmail: z.string().email("Please enter a valid email address."),
  passengerPhone: z.string().min(7, "Please enter a valid phone or WhatsApp number."),
  notes: z.string().optional(),
});

type FlightInquiryValues = z.infer<typeof flightInquirySchema>;

export function FlightInquiryForm() {
  const [submitted, setSubmitted] = React.useState<FlightInquiryValues | null>(
    null
  );

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FlightInquiryValues>({
    resolver: zodResolver(flightInquirySchema),
    defaultValues: {
      passengers: "1 Adult",
      travelClass: "Economy",
    },
  });

  function onSubmit(values: FlightInquiryValues) {
    setSubmitted(values);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="text-xl font-bold text-navy">
          Flight Inquiry Received
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          Thank you, <span className="font-semibold">{submitted.passengerName}</span>.
          Our air ticketing specialist has received your route inquiry from{" "}
          <span className="font-semibold">{submitted.fromLocation}</span> to{" "}
          <span className="font-semibold">{submitted.toDestination}</span> (
          {submitted.departureDate}, {submitted.passengers}, {submitted.travelClass}).
          We will contact you via {submitted.passengerPhone} or{" "}
          {submitted.passengerEmail} with current airline schedule and fare
          options.
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-6"
          onClick={() => {
            reset();
            setSubmitted(null);
          }}
        >
          Submit Another Flight Inquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="flight-from">From Location *</Label>
          <Input
            id="flight-from"
            placeholder="e.g., Dhaka (DAC)"
            {...register("fromLocation")}
          />
          {errors.fromLocation && (
            <p className="text-xs text-red-600">{errors.fromLocation.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="flight-to">To Destination *</Label>
          <Input
            id="flight-to"
            placeholder="e.g., London (LHR), Jeddah (JED), Dubai (DXB)"
            {...register("toDestination")}
          />
          {errors.toDestination && (
            <p className="text-xs text-red-600">{errors.toDestination.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-2">
          <Label htmlFor="flight-departure">Departure Date *</Label>
          <Input
            id="flight-departure"
            type="date"
            {...register("departureDate")}
          />
          {errors.departureDate && (
            <p className="text-xs text-red-600">
              {errors.departureDate.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="flight-return">Return Date (Optional)</Label>
          <Input id="flight-return" type="date" {...register("returnDate")} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="flight-passengers">Number of Passengers *</Label>
          <Input
            id="flight-passengers"
            placeholder="e.g., 2 Adults, 1 Child"
            {...register("passengers")}
          />
          {errors.passengers && (
            <p className="text-xs text-red-600">{errors.passengers.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label>Travel Class *</Label>
          <Controller
            name="travelClass"
            control={control}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger aria-label="Travel Class">
                  <SelectValue placeholder="Select class" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Economy">Economy</SelectItem>
                  <SelectItem value="Premium Economy">Premium Economy</SelectItem>
                  <SelectItem value="Business Class">Business Class</SelectItem>
                  <SelectItem value="First Class">First Class</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
          {errors.travelClass && (
            <p className="text-xs text-red-600">{errors.travelClass.message}</p>
          )}
        </div>
      </div>

      <div className="border-t border-slate-200 pt-5">
        <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-royal">
          <Plane className="h-4 w-4 text-gold" />
          Passenger Contact Information
        </p>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="flight-name">Full Name *</Label>
            <Input
              id="flight-name"
              placeholder="Contact person name"
              {...register("passengerName")}
            />
            {errors.passengerName && (
              <p className="text-xs text-red-600">
                {errors.passengerName.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="flight-email">Email Address *</Label>
            <Input
              id="flight-email"
              type="email"
              placeholder="you@example.com"
              {...register("passengerEmail")}
            />
            {errors.passengerEmail && (
              <p className="text-xs text-red-600">
                {errors.passengerEmail.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="flight-phone">Phone / WhatsApp *</Label>
            <Input
              id="flight-phone"
              type="tel"
              placeholder="+880 1XXX-XXXXXX"
              {...register("passengerPhone")}
            />
            {errors.passengerPhone && (
              <p className="text-xs text-red-600">
                {errors.passengerPhone.message}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="flight-notes">
          Baggage / Airline Preference / Stopover Notes (Optional)
        </Label>
        <Textarea
          id="flight-notes"
          rows={3}
          placeholder="e.g., Prefer direct flight, student extra baggage inquiry, wheelchair assistance..."
          {...register("notes")}
        />
      </div>

      <Button type="submit" variant="gold" size="lg" disabled={isSubmitting}>
        <Send className="h-4 w-4" />
        Request Flight Options
      </Button>
    </form>
  );
}
