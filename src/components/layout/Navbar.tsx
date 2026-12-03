"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
  ArrowRight,
} from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [openDropdown, setOpenDropdown] = React.useState<string | null>(null);
  const [mobileAccordion, setMobileAccordion] = React.useState<string | null>(null);
  const navRef = React.useRef<HTMLElement>(null);

  function closeMenus() {
    setMobileOpen(false);
    setOpenDropdown(null);
  }

  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md shadow-xs">
      {/* Top Corporate Bar */}
      <div className="hidden border-b border-navy-light/30 bg-navy text-xs text-slate-200 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-light"
            >
              <Phone className="h-3.5 w-3.5 text-gold" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>
            <a
              href={siteConfig.contact.emailHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-light"
            >
              <Mail className="h-3.5 w-3.5 text-gold" />
              <span>{siteConfig.contact.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <MapPin className="h-3.5 w-3.5 text-gold" />
            <span>{siteConfig.contact.shortAddress}</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo variant="dark" />

        {/* Desktop Links */}
        <nav
          ref={navRef}
          className="hidden items-center gap-0.5 lg:flex"
          aria-label="Primary"
        >
          {siteConfig.navigation.map((item) => {
            if (item.children && item.children.length > 0) {
              const isDropdownOpen = openDropdown === item.label;
              const isGroupActive =
                item.href === "/bangladesh-tours"
                  ? pathname.startsWith("/bangladesh-tours") ||
                    pathname.startsWith("/domestic-packages") ||
                    pathname.startsWith("/domestic-tours")
                  : pathname.startsWith(item.href);

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <div
                    className={cn(
                      "inline-flex items-center rounded-full text-sm font-semibold transition-colors",
                      isGroupActive
                        ? "bg-surface text-royal"
                        : "text-navy hover:bg-surface hover:text-royal"
                    )}
                  >
                    <Link
                      href={item.href}
                      onClick={closeMenus}
                      className="py-2 pl-3.5 pr-1"
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDropdown((prev) =>
                          prev === item.label ? null : item.label
                        )
                      }
                      aria-label={`Toggle ${item.label} menu`}
                      aria-expanded={isDropdownOpen}
                      className="py-2 pr-3 pl-0.5 cursor-pointer"
                    >
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform duration-200",
                          isDropdownOpen && "rotate-180"
                        )}
                      />
                    </button>
                  </div>

                  {isDropdownOpen && (
                    <div className="absolute left-0 top-full w-80 pt-2">
                      <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-xl ring-1 ring-navy/5">
                        {item.children.map((sub) => {
                          const active = pathname === sub.href;
                          return (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              onClick={closeMenus}
                              className={cn(
                                "block rounded-xl px-3.5 py-2.5 transition-colors",
                                active
                                  ? "bg-surface text-royal"
                                  : "hover:bg-surface/80"
                              )}
                            >
                              <div className="text-sm font-semibold text-navy">
                                {sub.label}
                              </div>
                              <div className="text-xs text-slate-500">
                                {sub.description}
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenus}
                className={cn(
                  "rounded-full px-3 py-2 text-sm font-semibold transition-colors",
                  isActive
                    ? "bg-surface text-royal"
                    : "text-navy hover:bg-surface hover:text-royal"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-2 lg:flex">
          <Button asChild variant="outline" size="sm">
            <a href={siteConfig.contact.phoneHref}>
              <Phone className="h-3.5 w-3.5 text-royal" />
              Call Now
            </a>
          </Button>
          <Button asChild variant="gold" size="sm">
            <Link href="/apply">
              Apply Now
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <Button
            asChild
            variant="outline"
            size="icon"
            aria-label="Call MRH Global Travel"
          >
            <a href={siteConfig.contact.phoneHref}>
              <Phone className="h-4 w-4 text-royal" />
            </a>
          </Button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-navy hover:bg-surface cursor-pointer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <div className="mx-auto max-w-7xl space-y-2 px-4 py-5 sm:px-6">
            {siteConfig.navigation.map((item) => {
              if (item.children && item.children.length > 0) {
                const isExpanded = mobileAccordion === item.label;
                return (
                  <div
                    key={item.label}
                    className="rounded-xl border border-slate-200/80"
                  >
                    <div className="flex items-center justify-between pr-2">
                      <Link
                        href={item.href}
                        onClick={closeMenus}
                        className="flex-1 px-4 py-3 text-sm font-semibold text-navy"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          setMobileAccordion((prev) =>
                            prev === item.label ? null : item.label
                          )
                        }
                        aria-label={`Expand ${item.label}`}
                        className="p-2 text-gold cursor-pointer"
                      >
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition-transform",
                            isExpanded && "rotate-180"
                          )}
                        />
                      </button>
                    </div>
                    {isExpanded && (
                      <div className="space-y-1 border-t border-slate-100 bg-surface/50 px-3 py-2">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={closeMenus}
                            className={cn(
                              "block rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                              pathname === sub.href
                                ? "bg-white text-royal shadow-2xs"
                                : "text-slate-700 hover:bg-white"
                            )}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenus}
                  className={cn(
                    "block rounded-xl px-4 py-3 text-sm font-semibold transition-colors",
                    active
                      ? "bg-surface text-royal"
                      : "text-navy hover:bg-surface"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="grid grid-cols-2 gap-3 pt-3">
              <Button asChild variant="outline" className="w-full">
                <a href={siteConfig.contact.phoneHref}>
                  <Phone className="h-4 w-4 text-royal" />
                  Call Us
                </a>
              </Button>
              <Button asChild variant="gold" className="w-full">
                <Link href="/apply" onClick={closeMenus}>
                  Apply Now
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
