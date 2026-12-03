"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const contactSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().min(7, "Please enter a valid phone or WhatsApp number."),
  subject: z.string().min(3, "Please enter a short subject."),
  message: z.string().min(10, "Please describe how we can assist you (at least 10 characters)."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [submittedData, setSubmittedData] = React.useState<ContactFormValues | null>(
    null
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  function onSubmit(values: ContactFormValues) {
    setSubmittedData(values);
    reset();
  }

  if (submittedData) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="text-xl font-bold text-navy">Message Received</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          Thank you, <span className="font-semibold">{submittedData.fullName}</span>. Your
          inquiry regarding <span className="font-semibold">{submittedData.subject}</span> has
          been recorded. An MRH Global Travel consultant will contact you shortly via{" "}
          {submittedData.phone} or {submittedData.email}.
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-6"
          onClick={() => setSubmittedData(null)}
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-fullName">Full Name *</Label>
          <Input
            id="contact-fullName"
            placeholder="Your full name"
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className="text-xs text-red-600">{errors.fullName.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-email">Email Address *</Label>
          <Input
            id="contact-email"
            type="email"
            placeholder="you@example.com"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-phone">Phone / WhatsApp *</Label>
          <Input
            id="contact-phone"
            type="tel"
            placeholder="+880 1XXX-XXXXXX"
            {...register("phone")}
          />
          {errors.phone && (
            <p className="text-xs text-red-600">{errors.phone.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-subject">Subject *</Label>
          <Input
            id="contact-subject"
            placeholder="e.g., Umrah inquiry, Student visa consultation"
            {...register("subject")}
          />
          {errors.subject && (
            <p className="text-xs text-red-600">{errors.subject.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="contact-message">Your Message *</Label>
        <Textarea
          id="contact-message"
          rows={5}
          placeholder="Tell us about your travel plans, target country, or questions..."
          {...register("message")}
        />
        {errors.message && (
          <p className="text-xs text-red-600">{errors.message.message}</p>
        )}
      </div>

      <Button type="submit" variant="royal" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        <Send className="h-4 w-4" />
        Send Message
      </Button>
    </form>
  );
}
