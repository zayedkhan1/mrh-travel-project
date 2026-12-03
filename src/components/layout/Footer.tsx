import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { SocialIcon } from "@/components/shared/SocialIcon";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="border-t border-navy-light bg-navy-dark text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & About */}
          <div className="space-y-4 lg:col-span-4">
            <BrandLogo variant="light" showTagline />
            <p className="text-sm leading-relaxed text-slate-300">
              {siteConfig.description}
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              {siteConfig.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-gold hover:bg-gold hover:text-navy"
                >
                  <SocialIcon iconKey={social.key} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4 lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gold-light">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* All Six Services */}
          <div className="space-y-4 lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gold-light">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {servicesData.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="text-slate-300 transition-colors hover:text-gold-light"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-5 lg:col-span-3">
            <div className="space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-gold-light">
                Contact Information
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="hover:text-gold-light"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <a
                    href={siteConfig.contact.emailHref}
                    className="break-all hover:text-gold-light"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>{siteConfig.contact.address}</span>
                </li>
              </ul>
            </div>

            <div className="space-y-2 pt-1">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Travel & Visa Newsletter
              </h4>
              <p className="text-xs text-slate-400">
                Receive helpful travel checklists and consultancy updates.
              </p>
              <NewsletterForm />
            </div>
          </div>
        </div>

        {/* Disclaimer + Bottom Bar */}
        <div className="mt-12 border-t border-white/10 pt-6 space-y-4">
          <p className="text-xs leading-relaxed text-slate-400">
            {siteConfig.disclaimers.visa}
          </p>
          <div className="flex flex-col items-start justify-between gap-4 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p>
              &copy; {currentYear} {siteConfig.companyName}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              {siteConfig.legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-gold-light"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
