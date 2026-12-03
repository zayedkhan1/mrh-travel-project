"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
});

type NewsletterValues = z.infer<typeof newsletterSchema>;

export function NewsletterForm() {
  const [submittedEmail, setSubmittedEmail] = React.useState<string | null>(
    null
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
  });

  function onSubmit(values: NewsletterValues) {
    setSubmittedEmail(values.email);
    reset();
  }

  return (
    <div className="space-y-3">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2 sm:flex-row">
        <Input
          type="email"
          placeholder="Enter your email"
          aria-label="Email address for newsletter"
          className="border-white/20 bg-white/10 text-white placeholder:text-slate-300 focus-visible:ring-gold"
          {...register("email")}
        />
        <Button
          type="submit"
          variant="gold"
          size="default"
          disabled={isSubmitting}
          className="shrink-0"
        >
          <Send className="h-4 w-4" />
          Subscribe
        </Button>
      </form>
      {errors.email && (
        <p className="text-xs text-amber-300">{errors.email.message}</p>
      )}
      {submittedEmail && (
        <p className="inline-flex items-center gap-1.5 text-xs text-emerald-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          Thank you! {submittedEmail} has been noted for travel updates.
        </p>
      )}
    </div>
  );
}
