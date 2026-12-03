"use client";

import * as React from "react";
import Link from "next/link";
import {
  BarChart3,
  Briefcase,
  CheckCircle2,
  ClipboardList,
  Download,
  Edit3,
  ExternalLink,
  Info,
  LayoutDashboard,
  MapPin,
  MessageCircle,
  MessageSquare,
  Package,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { bangladeshDestinationsData } from "@/data/bangladesh-destinations";
import { bangladeshPackagesData } from "@/data/bangladesh-packages";
import {
  buildBookingWhatsAppUrl,
  domesticTourCategories,
  formatBdtPrice,
  sampleDomesticBookingsData,
} from "@/data/bangladesh-tours";
import { imageConfig } from "@/config/images";
import { siteConfig } from "@/config/site";
import type {
  DomesticBookingStatus,
  DomesticDestination,
  DomesticTourBooking,
  DomesticTourCategory,
  DomesticTourPackage,
} from "@/types";
import { cn } from "@/lib/utils";

type AdminTab =
  | "overview"
  | "destinations"
  | "packages"
  | "bookings"
  | "inquiries";

const statusColors: Record<DomesticBookingStatus, string> = {
  NEW: "bg-blue-100 text-blue-800 border-blue-200",
  CONTACTED: "bg-amber-100 text-amber-800 border-amber-200",
  CONFIRMED: "bg-emerald-100 text-emerald-800 border-emerald-200",
  COMPLETED: "bg-slate-200 text-slate-800 border-slate-300",
  CANCELLED: "bg-rose-100 text-rose-800 border-rose-200",
};

const allStatuses: DomesticBookingStatus[] = [
  "NEW",
  "CONTACTED",
  "CONFIRMED",
  "COMPLETED",
  "CANCELLED",
];

const EMPTY_LOCAL_BOOKINGS_JSON = "[]";

function subscribeToStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getLocalBookingsSnapshot(): string {
  try {
    return (
      window.localStorage.getItem("mrh_demo_domestic_bookings") ||
      EMPTY_LOCAL_BOOKINGS_JSON
    );
  } catch {
    return EMPTY_LOCAL_BOOKINGS_JSON;
  }
}

function getServerBookingsSnapshot(): string {
  return EMPTY_LOCAL_BOOKINGS_JSON;
}

export function DomesticTourismAdmin() {
  const [activeTab, setActiveTab] = React.useState<AdminTab>("overview");
  const [destinations, setDestinations] = React.useState<DomesticDestination[]>(
    bangladeshDestinationsData
  );
  const [packages, setPackages] = React.useState<DomesticTourPackage[]>(
    bangladeshPackagesData
  );
  const localBookingsJson = React.useSyncExternalStore(
    subscribeToStorage,
    getLocalBookingsSnapshot,
    getServerBookingsSnapshot
  );
  const [bookingOverrides, setBookingOverrides] = React.useState<
    Record<string, Partial<DomesticTourBooking>>
  >({});

  const bookings = React.useMemo(() => {
    let localParsed: DomesticTourBooking[] = [];
    try {
      const parsed = JSON.parse(localBookingsJson);
      if (Array.isArray(parsed)) localParsed = parsed;
    } catch {
      localParsed = [];
    }
    return [...localParsed, ...sampleDomesticBookingsData].map((b) =>
      bookingOverrides[b.id] ? { ...b, ...bookingOverrides[b.id] } : b
    );
  }, [localBookingsJson, bookingOverrides]);

  /* ---------------- Destination Form State ---------------- */
  const [destEditorOpen, setDestEditorOpen] = React.useState(false);
  const [editingDestId, setEditingDestId] = React.useState<string | null>(null);
  const [destForm, setDestForm] = React.useState({
    name: "",
    district: "",
    region: "",
    shortDescription: "",
    description: "",
    coverImage: imageConfig.bangladeshDestinations.bandarban as string,
    attractionsText: "",
    bestTimeToVisit: "October to March",
    estimatedBudget: "BDT 5,000 – 9,000 per person",
    isFeatured: true,
  });

  function openNewDestination() {
    setEditingDestId(null);
    setDestForm({
      name: "",
      district: "",
      region: "",
      shortDescription: "",
      description: "",
      coverImage: imageConfig.bangladeshDestinations.bandarban,
      attractionsText: "",
      bestTimeToVisit: "October to March",
      estimatedBudget: "BDT 5,000 – 9,000 per person",
      isFeatured: true,
    });
    setDestEditorOpen(true);
  }

  function openEditDestination(dest: DomesticDestination) {
    setEditingDestId(dest.id);
    setDestForm({
      name: dest.name,
      district: dest.district,
      region: dest.region,
      shortDescription: dest.shortDescription,
      description: dest.description,
      coverImage: dest.coverImage,
      attractionsText: dest.attractions.join(", "),
      bestTimeToVisit: dest.bestTimeToVisit,
      estimatedBudget: dest.estimatedBudget,
      isFeatured: dest.isFeatured,
    });
    setDestEditorOpen(true);
  }

  function handleSaveDestination(e: React.FormEvent) {
    e.preventDefault();
    if (!destForm.name.trim()) return;
    const attractions = destForm.attractionsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    if (editingDestId) {
      setDestinations((prev) =>
        prev.map((d) =>
          d.id === editingDestId
            ? {
                ...d,
                name: destForm.name.trim(),
                district: destForm.district.trim(),
                region: destForm.region.trim(),
                shortDescription: destForm.shortDescription.trim(),
                description: destForm.description.trim(),
                coverImage: destForm.coverImage.trim() || d.coverImage,
                attractions,
                bestTimeToVisit: destForm.bestTimeToVisit,
                estimatedBudget: destForm.estimatedBudget,
                isFeatured: destForm.isFeatured,
              }
            : d
        )
      );
    } else {
      const slug = destForm.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      const created: DomesticDestination = {
        id: `dest-${Date.now()}`,
        name: destForm.name.trim(),
        slug: slug || `dest-${Date.now()}`,
        district: destForm.district.trim() || "Bangladesh",
        region: destForm.region.trim() || "Bangladesh",
        shortDescription: destForm.shortDescription.trim(),
        description: destForm.description.trim() || destForm.shortDescription.trim(),
        coverImage:
          destForm.coverImage.trim() ||
          imageConfig.bangladeshDestinations.bandarban,
        coverAlt: `${destForm.name.trim()} destination`,
        gallery: [
          destForm.coverImage.trim() ||
            imageConfig.bangladeshDestinations.bandarban,
        ],
        attractions: attractions.length > 0 ? attractions : ["Scenic Viewpoint"],
        bestTimeToVisit: destForm.bestTimeToVisit,
        travelTips: ["Carry NID card and comfortable footwear."],
        estimatedBudget: destForm.estimatedBudget,
        recommendedDuration: "2–3 Days",
        transportationInfo: "Highway coach / private vehicle from Dhaka.",
        accommodationInfo: "Local resorts and standard hotels.",
        faqs: [],
        mapPosition: { x: 55, y: 55 },
        isFeatured: destForm.isFeatured,
      };
      setDestinations((prev) => [created, ...prev]);
    }
    setDestEditorOpen(false);
  }

  /* ---------------- Package Form State ---------------- */
  const [pkgEditorOpen, setPkgEditorOpen] = React.useState(false);
  const [editingPkgId, setEditingPkgId] = React.useState<string | null>(null);
  const [pkgForm, setPkgForm] = React.useState({
    title: "",
    destinationSlug: destinations[0]?.slug || "bandarban",
    duration: "2 Days / 1 Night",
    durationDays: 2,
    pricePerPerson: 5500,
    category: "Adventure Tours" as DomesticTourCategory,
    shortDescription: "",
    itinerarySummary: "Day 1: Arrival & Sightseeing\nDay 2: Morning Tour & Return",
    includedText: "Round-trip transport, Accommodation, Standard meals",
    excludedText: "Spot entry tickets, Personal expenses",
    availableDatesText: "Every Weekend (Sample)",
    isActive: true,
  });

  function openNewPackage() {
    setEditingPkgId(null);
    setPkgForm({
      title: "",
      destinationSlug: destinations[0]?.slug || "bandarban",
      duration: "2 Days / 1 Night",
      durationDays: 2,
      pricePerPerson: 5500,
      category: "Adventure Tours",
      shortDescription: "",
      itinerarySummary: "Day 1: Arrival & Sightseeing\nDay 2: Morning Tour & Return",
      includedText: "Round-trip transport, Accommodation, Standard meals",
      excludedText: "Spot entry tickets, Personal expenses",
      availableDatesText: "Every Weekend (Sample)",
      isActive: true,
    });
    setPkgEditorOpen(true);
  }

  function openEditPackage(pkg: DomesticTourPackage) {
    setEditingPkgId(pkg.id);
    setPkgForm({
      title: pkg.title,
      destinationSlug: pkg.destinationSlug,
      duration: pkg.duration,
      durationDays: pkg.durationDays,
      pricePerPerson: pkg.pricePerPerson,
      category: pkg.category,
      shortDescription: pkg.shortDescription,
      itinerarySummary: pkg.itinerary
        .map((d) => `Day ${d.day}: ${d.title}`)
        .join("\n"),
      includedText: pkg.includedServices.join(", "),
      excludedText: pkg.excludedServices.join(", "),
      availableDatesText: pkg.availableDates.join(", "),
      isActive: pkg.isActive,
    });
    setPkgEditorOpen(true);
  }

  function handleSavePackage(e: React.FormEvent) {
    e.preventDefault();
    if (!pkgForm.title.trim()) return;

    const dest =
      destinations.find((d) => d.slug === pkgForm.destinationSlug) ||
      destinations[0];

    const parsedItinerary = pkgForm.itinerarySummary
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line, idx) => ({
        day: idx + 1,
        title: line.replace(/^Day\s*\d+\s*:\s*/i, ""),
        activities: ["Guided sightseeing & coordinator assistance"],
      }));

    const included = pkgForm.includedText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const excluded = pkgForm.excludedText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const dates = pkgForm.availableDatesText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    if (editingPkgId) {
      setPackages((prev) =>
        prev.map((p) =>
          p.id === editingPkgId
            ? {
                ...p,
                title: pkgForm.title.trim(),
                destinationId: dest.id,
                destinationSlug: dest.slug,
                destinationName: dest.name,
                duration: pkgForm.duration,
                durationDays: Number(pkgForm.durationDays) || 2,
                pricePerPerson: Number(pkgForm.pricePerPerson) || 5000,
                category: pkgForm.category,
                shortDescription: pkgForm.shortDescription.trim(),
                itinerary:
                  parsedItinerary.length > 0 ? parsedItinerary : p.itinerary,
                includedServices: included,
                excludedServices: excluded,
                availableDates: dates,
                isActive: pkgForm.isActive,
              }
            : p
        )
      );
    } else {
      const slug = pkgForm.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      const created: DomesticTourPackage = {
        id: `pkg-${Date.now()}`,
        title: pkgForm.title.trim(),
        slug: slug || `pkg-${Date.now()}`,
        destinationId: dest.id,
        destinationSlug: dest.slug,
        destinationName: dest.name,
        shortDescription: pkgForm.shortDescription.trim(),
        description: pkgForm.shortDescription.trim(),
        coverImage: dest.coverImage,
        coverAlt: `${pkgForm.title.trim()} cover`,
        gallery: dest.gallery,
        duration: pkgForm.duration,
        durationDays: Number(pkgForm.durationDays) || 2,
        pricePerPerson: Number(pkgForm.pricePerPerson) || 5500,
        childPricePerPerson: Math.round(
          (Number(pkgForm.pricePerPerson) || 5500) * 0.75
        ),
        minTravelers: 2,
        maxTravelers: 24,
        category: pkgForm.category,
        sampleRating: 4.8,
        sampleReviewCount: 1,
        hotelInfo: dest.accommodationInfo,
        transportationDetails: dest.transportationInfo,
        itinerary:
          parsedItinerary.length > 0
            ? parsedItinerary
            : [{ day: 1, title: "Arrival & Sightseeing", activities: ["Tour briefing"] }],
        includedServices: included,
        excludedServices: excluded,
        availableDates: dates,
        importantInstructions: ["Carry original NID card."],
        cancellationPolicy: "Inquiry-based booking terms.",
        faqs: [],
        isFeatured: true,
        isActive: pkgForm.isActive,
      };
      setPackages((prev) => [created, ...prev]);
    }
    setPkgEditorOpen(false);
  }

  /* ---------------- Bookings Filtering & Actions ---------------- */
  const [bookingSearch, setBookingSearch] = React.useState("");
  const [bookingDestFilter, setBookingDestFilter] = React.useState("All");
  const [bookingStatusFilter, setBookingStatusFilter] = React.useState("All");
  const [selectedBooking, setSelectedBooking] =
    React.useState<DomesticTourBooking | null>(null);
  const [notesDraft, setNotesDraft] = React.useState("");

  const filteredBookings = React.useMemo(() => {
    const q = bookingSearch.trim().toLowerCase();
    return bookings.filter((b) => {
      const matchesSearch =
        !q ||
        b.fullName.toLowerCase().includes(q) ||
        b.bookingReference.toLowerCase().includes(q) ||
        b.phone.toLowerCase().includes(q);
      const matchesDest =
        bookingDestFilter === "All" || b.destinationName === bookingDestFilter;
      const matchesStatus =
        bookingStatusFilter === "All" || b.status === bookingStatusFilter;
      return matchesSearch && matchesDest && matchesStatus;
    });
  }, [bookings, bookingSearch, bookingDestFilter, bookingStatusFilter]);

  function updateBookingStatus(id: string, status: DomesticBookingStatus) {
    setBookingOverrides((prev) => ({
      ...prev,
      [id]: { ...prev[id], status },
    }));
    if (selectedBooking?.id === id) {
      setSelectedBooking({ ...selectedBooking, status });
    }
  }

  function saveInternalNotes(id: string) {
    setBookingOverrides((prev) => ({
      ...prev,
      [id]: { ...prev[id], internalNotes: notesDraft },
    }));
    if (selectedBooking?.id === id) {
      setSelectedBooking({ ...selectedBooking, internalNotes: notesDraft });
    }
  }

  function exportBookingsCsv() {
    const headers = [
      "Booking Reference",
      "Customer Name",
      "Email",
      "Phone",
      "Package",
      "Destination",
      "Travel Date",
      "Adults",
      "Children",
      "Total Travelers",
      "Estimated Amount (BDT)",
      "Status",
      "Special Requests",
    ];
    const rows = filteredBookings.map((b) => [
      b.bookingReference,
      b.fullName,
      b.email,
      b.phone,
      b.packageTitle,
      b.destinationName,
      b.travelDate,
      String(b.adults),
      String(b.children),
      String(b.totalTravelers),
      String(b.estimatedAmount),
      b.status,
      (b.specialRequests || "").replace(/"/g, '""'),
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `mrh-domestic-bookings-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  /* ---------------- Analytics Computed Metrics ---------------- */
  const totalDestinations = destinations.length;
  const activePackagesCount = packages.filter((p) => p.isActive).length;
  const totalBookingsCount = bookings.length;
  const newBookingsCount = bookings.filter((b) => b.status === "NEW").length;
  const confirmedBookingsCount = bookings.filter(
    (b) => b.status === "CONFIRMED"
  ).length;

  const popularDestinations = React.useMemo(() => {
    const counts = new Map<string, number>();
    for (const b of bookings) {
      counts.set(b.destinationName, (counts.get(b.destinationName) || 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
  }, [bookings]);

  const sidebarMenu: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "destinations", label: "Manage Destinations", icon: MapPin },
    { id: "packages", label: "Manage Tour Packages", icon: Package },
    { id: "bookings", label: "Manage Bookings", icon: ClipboardList },
    { id: "inquiries", label: "Customer Inquiries", icon: MessageSquare },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Frontend Mode Banner */}
      <div className="mb-6 flex flex-col justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs text-slate-700 sm:flex-row sm:items-center">
        <div className="flex items-start gap-2.5">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <p>
            <strong className="text-navy">Admin Frontend Workspace (Demo State):</strong>{" "}
            All CRUD actions, status updates, and CSV exports work live in browser state and incorporate inquiries submitted on{" "}
            <Link href="/domestic-tours/book" className="font-semibold text-royal underline">
              /domestic-tours/book
            </Link>
            . Ready to connect to PostgreSQL + Prisma + Auth in Part 2.
          </p>
        </div>
        <Button asChild variant="outline" size="sm" className="shrink-0">
          <Link href="/bangladesh-tours">
            View Public Page
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Admin Sidebar with "Domestic Tourism" section */}
        <aside className="lg:col-span-3">
          <div className="rounded-2xl border border-slate-200 bg-navy p-4 text-white shadow-lg">
            <div className="mb-4 border-b border-white/15 pb-3">
              <p className="text-[11px] font-bold uppercase tracking-widest text-gold-light">
                Admin Dashboard
              </p>
              <h2 className="mt-1 flex items-center gap-2 text-base font-bold">
                <Briefcase className="h-4 w-4 text-gold" />
                Domestic Tourism
              </h2>
            </div>
            <nav className="space-y-1.5" aria-label="Domestic Tourism Admin Menu">
              {sidebarMenu.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={cn(
                      "flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-colors cursor-pointer",
                      active
                        ? "bg-gold text-navy"
                        : "text-slate-200 hover:bg-white/10"
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main Workspace Panel */}
        <div className="space-y-6 lg:col-span-9">
          {/* OVERVIEW / ANALYTICS */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    label: "Total Destinations",
                    value: totalDestinations,
                    accent: "text-royal",
                  },
                  {
                    label: "Active Tour Packages",
                    value: activePackagesCount,
                    accent: "text-navy",
                  },
                  {
                    label: "Total Booking Inquiries",
                    value: totalBookingsCount,
                    accent: "text-royal",
                  },
                  {
                    label: "New Booking Inquiries",
                    value: newBookingsCount,
                    accent: "text-amber-600",
                  },
                  {
                    label: "Confirmed Bookings",
                    value: confirmedBookingsCount,
                    accent: "text-emerald-600",
                  },
                  {
                    label: "Featured Destinations",
                    value: destinations.filter((d) => d.isFeatured).length,
                    accent: "text-gold",
                  },
                ].map((stat) => (
                  <Card key={stat.label}>
                    <CardContent className="p-5 space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        {stat.label}
                      </p>
                      <p className={cn("text-3xl font-extrabold", stat.accent)}>
                        {stat.value}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardContent className="p-6 space-y-4">
                    <h3 className="flex items-center gap-2 text-base font-bold text-navy">
                      <BarChart3 className="h-5 w-5 text-royal" />
                      Most Popular Destinations (By Inquiries)
                    </h3>
                    <div className="space-y-3">
                      {popularDestinations.map(([name, count]) => (
                        <div key={name} className="space-y-1">
                          <div className="flex justify-between text-xs font-semibold">
                            <span className="text-navy">{name}</span>
                            <span className="text-royal">{count} inquiries</span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-surface">
                            <div
                              className="h-full rounded-full bg-gold"
                              style={{
                                width: `${Math.min(
                                  100,
                                  Math.round((count / Math.max(1, totalBookingsCount)) * 100)
                                )}%`,
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6 space-y-4">
                    <h3 className="text-base font-bold text-navy">
                      Recent Booking Inquiries
                    </h3>
                    <div className="space-y-3">
                      {bookings.slice(0, 4).map((b) => (
                        <div
                          key={b.id}
                          className="flex items-center justify-between rounded-xl border border-slate-100 bg-surface/60 px-3.5 py-2.5 text-xs"
                        >
                          <div>
                            <p className="font-bold text-navy">{b.fullName}</p>
                            <p className="text-slate-500">
                              {b.destinationName} &bull; {b.travelDate}
                            </p>
                          </div>
                          <span
                            className={cn(
                              "rounded-full border px-2.5 py-0.5 text-[10px] font-bold",
                              statusColors[b.status]
                            )}
                          >
                            {b.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* MANAGE DESTINATIONS */}
          {activeTab === "destinations" && (
            <Card>
              <CardContent className="p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold text-navy">
                      Manage Bangladesh Destinations ({destinations.length})
                    </h2>
                    <p className="text-xs text-slate-500">
                      Add, edit, feature/unfeature, or remove destinations.
                    </p>
                  </div>
                  <Button variant="gold" size="sm" onClick={openNewDestination}>
                    <Plus className="h-4 w-4" />
                    Add Destination
                  </Button>
                </div>

                {destEditorOpen && (
                  <form
                    onSubmit={handleSaveDestination}
                    className="rounded-2xl border border-royal/25 bg-surface p-5 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-navy">
                        {editingDestId ? "Edit Destination" : "Add New Destination"}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setDestEditorOpen(false)}
                        className="text-slate-500 hover:text-navy cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-3">
                      <div className="space-y-1.5">
                        <Label>Destination Name *</Label>
                        <Input
                          value={destForm.name}
                          onChange={(e) =>
                            setDestForm({ ...destForm, name: e.target.value })
                          }
                          required
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label>District</Label>
                        <Input
                          value={destForm.district}
                          onChange={(e) =>
                            setDestForm({ ...destForm, district: e.target.value })
                          }
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label>Region</Label>
                        <Input
                          value={destForm.region}
                          onChange={(e) =>
                            setDestForm({ ...destForm, region: e.target.value })
                          }
                        />
                      </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label>Image URL / Path</Label>
                        <Input
                          value={destForm.coverImage}
                          onChange={(e) =>
                            setDestForm({
                              ...destForm,
                              coverImage: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label>Tourist Attractions (comma-separated)</Label>
                        <Input
                          value={destForm.attractionsText}
                          onChange={(e) =>
                            setDestForm({
                              ...destForm,
                              attractionsText: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label>Short Description</Label>
                      <Textarea
                        rows={2}
                        value={destForm.shortDescription}
                        onChange={(e) =>
                          setDestForm({
                            ...destForm,
                            shortDescription: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <label className="inline-flex items-center gap-2 text-xs font-semibold text-navy cursor-pointer">
                        <input
                          type="checkbox"
                          checked={destForm.isFeatured}
                          onChange={(e) =>
                            setDestForm({
                              ...destForm,
                              isFeatured: e.target.checked,
                            })
                          }
                        />
                        Mark as Featured Destination
                      </label>
                      <Button type="submit" variant="royal" size="sm">
                        Save Destination
                      </Button>
                    </div>
                  </form>
                )}

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                        <th className="py-3 pr-4">Destination</th>
                        <th className="py-3 pr-4">District / Region</th>
                        <th className="py-3 pr-4">Featured</th>
                        <th className="py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {destinations.map((dest) => (
                        <tr key={dest.id}>
                          <td className="py-3 pr-4 font-semibold text-navy">
                            {dest.name}
                          </td>
                          <td className="py-3 pr-4 text-xs text-slate-600">
                            {dest.district} ({dest.region})
                          </td>
                          <td className="py-3 pr-4">
                            <button
                              type="button"
                              onClick={() =>
                                setDestinations((prev) =>
                                  prev.map((d) =>
                                    d.id === dest.id
                                      ? { ...d, isFeatured: !d.isFeatured }
                                      : d
                                  )
                                )
                              }
                              className={cn(
                                "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold cursor-pointer",
                                dest.isFeatured
                                  ? "bg-gold/20 text-navy"
                                  : "bg-slate-100 text-slate-500"
                              )}
                            >
                              <Star className="h-3 w-3" />
                              {dest.isFeatured ? "Featured" : "Standard"}
                            </button>
                          </td>
                          <td className="py-3 text-right space-x-2">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => openEditDestination(dest)}
                            >
                              <Edit3 className="h-3.5 w-3.5" />
                            </Button>
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                setDestinations((prev) =>
                                  prev.filter((d) => d.id !== dest.id)
                                )
                              }
                            >
                              <Trash2 className="h-3.5 w-3.5 text-rose-600" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}

          {/* MANAGE TOUR PACKAGES */}
          {activeTab === "packages" && (
            <Card>
              <CardContent className="p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold text-navy">
                      Manage Domestic Tour Packages ({packages.length})
                    </h2>
                    <p className="text-xs text-slate-500">
                      Create, edit, set demo prices, manage itineraries, or activate/deactivate packages.
                    </p>
                  </div>
                  <Button variant="gold" size="sm" onClick={openNewPackage}>
                    <Plus className="h-4 w-4" />
                    Create Package
                  </Button>
                </div>

                {pkgEditorOpen && (
                  <form
                    onSubmit={handleSavePackage}
                    className="rounded-2xl border border-royal/25 bg-surface p-5 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-navy">
                        {editingPkgId ? "Edit Tour Package" : "Create New Tour Package"}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setPkgEditorOpen(false)}
                        className="text-slate-500 hover:text-navy cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label>Package Title *</Label>
                        <Input
                          value={pkgForm.title}
                          onChange={(e) =>
                            setPkgForm({ ...pkgForm, title: e.target.value })
                          }
                          required
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label>Destination</Label>
                        <Select
                          value={pkgForm.destinationSlug}
                          onValueChange={(v) =>
                            setPkgForm({ ...pkgForm, destinationSlug: v })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {destinations.map((d) => (
                              <SelectItem key={d.slug} value={d.slug}>
                                {d.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-3">
                      <div className="space-y-1.5">
                        <Label>Demo Price Per Person (BDT)</Label>
                        <Input
                          type="number"
                          value={pkgForm.pricePerPerson}
                          onChange={(e) =>
                            setPkgForm({
                              ...pkgForm,
                              pricePerPerson: Number(e.target.value),
                            })
                          }
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label>Duration Label</Label>
                        <Input
                          value={pkgForm.duration}
                          onChange={(e) =>
                            setPkgForm({ ...pkgForm, duration: e.target.value })
                          }
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label>Category</Label>
                        <Select
                          value={pkgForm.category}
                          onValueChange={(v) =>
                            setPkgForm({
                              ...pkgForm,
                              category: v as DomesticTourCategory,
                            })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {domesticTourCategories.map((c) => (
                              <SelectItem key={c.name} value={c.name}>
                                {c.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label>Day-by-Day Itinerary (one line per day)</Label>
                      <Textarea
                        rows={3}
                        value={pkgForm.itinerarySummary}
                        onChange={(e) =>
                          setPkgForm({
                            ...pkgForm,
                            itinerarySummary: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label>Included Services (comma-separated)</Label>
                        <Input
                          value={pkgForm.includedText}
                          onChange={(e) =>
                            setPkgForm({
                              ...pkgForm,
                              includedText: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label>Available Dates (comma-separated)</Label>
                        <Input
                          value={pkgForm.availableDatesText}
                          onChange={(e) =>
                            setPkgForm({
                              ...pkgForm,
                              availableDatesText: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <label className="inline-flex items-center gap-2 text-xs font-semibold text-navy cursor-pointer">
                        <input
                          type="checkbox"
                          checked={pkgForm.isActive}
                          onChange={(e) =>
                            setPkgForm({
                              ...pkgForm,
                              isActive: e.target.checked,
                            })
                          }
                        />
                        Package Active on Website
                      </label>
                      <Button type="submit" variant="royal" size="sm">
                        Save Tour Package
                      </Button>
                    </div>
                  </form>
                )}

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                        <th className="py-3 pr-4">Package</th>
                        <th className="py-3 pr-4">Destination</th>
                        <th className="py-3 pr-4">Demo Price</th>
                        <th className="py-3 pr-4">Status</th>
                        <th className="py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {packages.map((pkg) => (
                        <tr key={pkg.id}>
                          <td className="py-3 pr-4">
                            <p className="font-semibold text-navy">{pkg.title}</p>
                            <p className="text-xs text-slate-500">
                              {pkg.duration} &bull; {pkg.category}
                            </p>
                          </td>
                          <td className="py-3 pr-4 text-xs text-slate-600">
                            {pkg.destinationName}
                          </td>
                          <td className="py-3 pr-4 font-semibold text-navy">
                            {formatBdtPrice(pkg.pricePerPerson)}
                          </td>
                          <td className="py-3 pr-4">
                            <button
                              type="button"
                              onClick={() =>
                                setPackages((prev) =>
                                  prev.map((p) =>
                                    p.id === pkg.id
                                      ? { ...p, isActive: !p.isActive }
                                      : p
                                  )
                                )
                              }
                              className={cn(
                                "rounded-full px-2.5 py-0.5 text-xs font-semibold cursor-pointer",
                                pkg.isActive
                                  ? "bg-emerald-100 text-emerald-800"
                                  : "bg-slate-100 text-slate-500"
                              )}
                            >
                              {pkg.isActive ? "Active" : "Inactive"}
                            </button>
                          </td>
                          <td className="py-3 text-right space-x-2">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => openEditPackage(pkg)}
                            >
                              <Edit3 className="h-3.5 w-3.5" />
                            </Button>
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                setPackages((prev) =>
                                  prev.filter((p) => p.id !== pkg.id)
                                )
                              }
                            >
                              <Trash2 className="h-3.5 w-3.5 text-rose-600" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}

          {/* MANAGE BOOKINGS & CUSTOMER INQUIRIES */}
          {(activeTab === "bookings" || activeTab === "inquiries") && (
            <Card>
              <CardContent className="p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold text-navy">
                      {activeTab === "inquiries"
                        ? "Customer Tour Inquiries"
                        : "Manage Domestic Tour Bookings"}{" "}
                      ({filteredBookings.length})
                    </h2>
                    <p className="text-xs text-slate-500">
                      Search by customer name, filter by destination or status, add internal notes, contact on WhatsApp, or export CSV.
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={exportBookingsCsv}
                  >
                    <Download className="h-4 w-4" />
                    Export CSV
                  </Button>
                </div>

                {/* Filters */}
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <Input
                      value={bookingSearch}
                      onChange={(e) => setBookingSearch(e.target.value)}
                      placeholder="Search customer or ref..."
                      className="pl-9"
                    />
                  </div>
                  <Select
                    value={bookingDestFilter}
                    onValueChange={setBookingDestFilter}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Filter Destination" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All Destinations</SelectItem>
                      {destinations.map((d) => (
                        <SelectItem key={d.id} value={d.name}>
                          {d.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select
                    value={bookingStatusFilter}
                    onValueChange={setBookingStatusFilter}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Filter Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All Statuses</SelectItem>
                      {allStatuses.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                        <th className="py-3 pr-3">Reference / Customer</th>
                        <th className="py-3 pr-3">Package / Date</th>
                        <th className="py-3 pr-3">Est. Amount</th>
                        <th className="py-3 pr-3">Status</th>
                        <th className="py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredBookings.map((booking) => {
                        const waUrl = buildBookingWhatsAppUrl({
                          fullName: booking.fullName,
                          packageTitle: booking.packageTitle,
                          destinationName: booking.destinationName,
                          travelDate: booking.travelDate,
                          totalTravelers: booking.totalTravelers,
                          bookingReference: booking.bookingReference,
                          whatsappNumber: booking.phone.replace(/[^0-9]/g, ""),
                        });
                        return (
                          <tr key={booking.id}>
                            <td className="py-3 pr-3">
                              <p className="font-mono text-[11px] font-bold text-royal">
                                {booking.bookingReference}
                              </p>
                              <p className="font-semibold text-navy">
                                {booking.fullName}
                              </p>
                              <p className="text-xs text-slate-500">
                                {booking.phone}
                              </p>
                            </td>
                            <td className="py-3 pr-3">
                              <p className="text-xs font-semibold text-navy">
                                {booking.packageTitle}
                              </p>
                              <p className="text-xs text-slate-500">
                                {booking.travelDate} &bull; {booking.totalTravelers}{" "}
                                travelers
                              </p>
                            </td>
                            <td className="py-3 pr-3 text-xs font-bold text-navy">
                              {formatBdtPrice(booking.estimatedAmount)}
                            </td>
                            <td className="py-3 pr-3">
                              <select
                                value={booking.status}
                                onChange={(e) =>
                                  updateBookingStatus(
                                    booking.id,
                                    e.target.value as DomesticBookingStatus
                                  )
                                }
                                aria-label={`Status for ${booking.bookingReference}`}
                                className={cn(
                                  "rounded-full border px-2.5 py-1 text-[11px] font-bold cursor-pointer",
                                  statusColors[booking.status]
                                )}
                              >
                                {allStatuses.map((st) => (
                                  <option key={st} value={st}>
                                    {st}
                                  </option>
                                ))}
                              </select>
                            </td>
                            <td className="py-3 text-right space-x-1.5">
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  setSelectedBooking(booking);
                                  setNotesDraft(booking.internalNotes || "");
                                }}
                              >
                                Details
                              </Button>
                              <Button asChild variant="outline" size="sm">
                                <a
                                  href={waUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`WhatsApp ${booking.fullName}`}
                                >
                                  <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
                                </a>
                              </Button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Selected Booking Details & Internal Notes Panel */}
                {selectedBooking && (
                  <div className="rounded-2xl border border-royal/30 bg-surface p-5 space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <Badge variant="royal">
                          {selectedBooking.bookingReference}
                        </Badge>
                        <h3 className="mt-1 text-lg font-bold text-navy">
                          {selectedBooking.fullName} — {selectedBooking.packageTitle}
                        </h3>
                        <p className="text-xs text-slate-600">
                          {selectedBooking.email} &bull; {selectedBooking.phone}{" "}
                          &bull; {selectedBooking.adults} Adults,{" "}
                          {selectedBooking.children} Children
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedBooking(null)}
                        className="text-slate-500 hover:text-navy cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    {selectedBooking.specialRequests && (
                      <p className="text-xs text-slate-700">
                        <strong>Special Requests:</strong>{" "}
                        {selectedBooking.specialRequests}
                      </p>
                    )}

                    <div className="space-y-2">
                      <Label>Internal Coordinator Notes</Label>
                      <Textarea
                        rows={2}
                        value={notesDraft}
                        onChange={(e) => setNotesDraft(e.target.value)}
                        placeholder="Add follow-up notes, quoted hotel, or transport details..."
                      />
                      <div className="flex flex-wrap gap-2">
                        <Button
                          type="button"
                          variant="royal"
                          size="sm"
                          onClick={() => saveInternalNotes(selectedBooking.id)}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Save Notes
                        </Button>
                        <Button asChild variant="gold" size="sm">
                          <a
                            href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            Company WhatsApp
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
