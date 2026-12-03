import type { Metadata } from "next";
import Link from "next/link";
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { SocialIcon } from "@/components/shared/SocialIcon";
import { ContactForm } from "@/components/forms/ContactForm";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { imageConfig } from "@/config/images";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact MRH Global Travel in Bhulta, Rupganj, Narayanganj, Bangladesh. Call +8801580384905, email mrhglobaltravel176@gmail.com, or chat on WhatsApp.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Contact Our Travel Consultants"
        description="Visit our Bhulta office, reach us by phone or WhatsApp, or send us a message online to discuss your travel, study, or visa plans."
        image={imageConfig.hero.contact}
        imageAlt="MRH Global Travel office communication"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Contact Information Column */}
            <div className="space-y-6 lg:col-span-5">
              <Card>
                <CardContent className="p-7 space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-navy">
                      Office &amp; Direct Contacts
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Reach our consultancy desk directly during business hours.
                    </p>
                  </div>

                  <div className="space-y-4 text-sm">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-royal">
                        <Phone className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-navy">Phone</p>
                        <a
                          href={siteConfig.contact.phoneHref}
                          className="text-slate-600 hover:text-royal"
                        >
                          {siteConfig.contact.phoneDisplay}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-royal">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-navy">Email</p>
                        <a
                          href={siteConfig.contact.emailHref}
                          className="break-all text-slate-600 hover:text-royal"
                        >
                          {siteConfig.contact.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-royal">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-navy">Office Address</p>
                        <p className="text-slate-600 leading-relaxed">
                          {siteConfig.contact.address}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-royal">
                        <Clock className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-navy">
                          Business Hours (Placeholder)
                        </p>
                        <ul className="mt-1 space-y-1 text-slate-600">
                          {siteConfig.contact.businessHours.map((item) => (
                            <li key={item.days}>
                              <span className="font-medium text-navy">
                                {item.days}:
                              </span>{" "}
                              {item.hours}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* WhatsApp & Apply CTAs */}
                  <div className="flex flex-wrap gap-3 border-t border-slate-200 pt-5">
                    <Button asChild variant="gold" className="flex-1">
                      <a
                        href={siteConfig.contact.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Chat on WhatsApp
                      </a>
                    </Button>
                    <Button asChild variant="outline" className="flex-1">
                      <Link href="/apply">Consultation Form</Link>
                    </Button>
                  </div>

                  {/* Social Links */}
                  <div className="border-t border-slate-200 pt-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Connect With Us
                    </p>
                    <div className="mt-3 flex items-center gap-2.5">
                      {siteConfig.socialLinks.map((social) => (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.label}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-surface text-navy transition-colors hover:border-royal hover:bg-royal hover:text-white"
                        >
                          <SocialIcon iconKey={social.key} />
                        </a>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form Column */}
            <div className="lg:col-span-7">
              <Card>
                <CardContent className="p-7 sm:p-9 space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-navy">
                      Send Us a Message
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Have a general question or want to schedule an in-office
                      visit? Fill out the form below.
                    </p>
                  </div>
                  <ContactForm />
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Google Maps Embed Placeholder */}
          <div className="mt-12 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-3 border-b border-slate-200 px-6 py-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-base font-bold text-navy">
                  Office Location Map (Placeholder)
                </h3>
                <p className="text-xs text-slate-500">
                  {siteConfig.contact.address}
                </p>
              </div>
              <Button asChild variant="outline" size="sm">
                <a
                  href="https://maps.google.com/?q=Mohattam+Shopping+Centre+Bhulta+Rupganj+Narayanganj+Bangladesh"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open in Google Maps
                </a>
              </Button>
            </div>
            <div className="relative flex h-72 w-full flex-col items-center justify-center bg-gradient-to-br from-surface via-slate-100 to-blue-50 p-6 text-center">
              <MapPin className="mb-3 h-10 w-10 text-royal" />
              <p className="text-base font-bold text-navy">
                Mohattam Shopping Centre — Bhulta-1460
              </p>
              <p className="mt-1 max-w-md text-xs text-slate-600">
                Shop 315, 3rd Floor, Rupganj, Narayanganj, Bangladesh. Replace
                this placeholder with your verified Google Maps iframe embed URL
                before production launch.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
