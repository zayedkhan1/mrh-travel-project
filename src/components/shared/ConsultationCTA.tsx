import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

interface ConsultationCTAProps {
  title?: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export function ConsultationCTA({
  title = "Ready to Start Your Journey?",
  description = "Speak with an MRH Global Travel consultant for personalized, transparent guidance tailored to your travel, study, or pilgrimage plans.",
  primaryHref = "/apply",
  primaryLabel = "Apply Now",
  secondaryHref = "/contact",
  secondaryLabel = "Contact Us",
}: ConsultationCTAProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy-dark via-navy to-royal py-16 text-white sm:py-20">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-royal-light/25 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-gold/25 bg-white/5 p-8 backdrop-blur-xs sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-light">
              MRH Global Travel Consultancy
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {title}
            </h2>
            <p className="text-base leading-relaxed text-slate-200">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <Button asChild variant="gold" size="lg">
              <Link href={primaryHref}>
                {primaryLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline-light" size="lg">
              <Link href={secondaryHref}>{secondaryLabel}</Link>
            </Button>
            <Button asChild variant="ghost" size="lg" className="text-white hover:bg-white/10 hover:text-gold-light">
              <a href={siteConfig.contact.phoneHref}>
                <PhoneCall className="h-4 w-4 text-gold-light" />
                {siteConfig.contact.phoneDisplay}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
