import { imageConfig } from "@/config/images";
import type {
  DomesticCustomerReview,
  DomesticTourBooking,
  DomesticTourCategory,
  ProcessStep,
} from "@/types";

export const domesticTourCategories: {
  name: DomesticTourCategory;
  description: string;
  badge: string;
}[] = [
  {
    name: "Adventure Tours",
    description: "Hill treks, waterfalls, caves & thrilling river trails.",
    badge: "Thrill & Trails",
  },
  {
    name: "Beach Tours",
    description: "Golden coastlines, coral islands & calm Bay of Bengal sunsets.",
    badge: "Coastal Escapes",
  },
  {
    name: "Mountain Tours",
    description: "Cloud-wrapped valleys, ridge viewpoints & hill-tract retreats.",
    badge: "Hill Tracts",
  },
  {
    name: "Family Tours",
    description: "Comfortable itineraries pace-matched for all generations.",
    badge: "All Ages",
  },
  {
    name: "Couple Tours",
    description: "Scenic resorts, peaceful lakeside cruises & private stays.",
    badge: "Private Stays",
  },
  {
    name: "Cultural Tours",
    description: "UNESCO archaeological wonders & living heritage towns.",
    badge: "Heritage",
  },
  {
    name: "Nature & Wildlife",
    description: "Mangrove safaris, freshwater swamps & wetland sanctuaries.",
    badge: "Eco Trails",
  },
  {
    name: "Weekend Getaways",
    description: "Refreshing 2-day escapes from Dhaka & Narayanganj.",
    badge: "Short Trips",
  },
];

export const domesticWhyTravelWithUs = [
  {
    title: "Organized Tour Packages",
    description:
      "Clear day-by-day itineraries with realistic travel timings so families and groups move smoothly.",
  },
  {
    title: "Professional Travel Assistance",
    description:
      "Dedicated coordinators help you pick the right season, route, and permit steps before departure.",
  },
  {
    title: "Comfortable Transportation Arrangements",
    description:
      "Assistance coordinating AC coaches, domestic flights, tourist vessels, and licensed hill vehicles.",
  },
  {
    title: "Accommodation Assistance",
    description:
      "Guidance selecting vetted resorts, eco-cottages, houseboats, or city hotels matching your budget.",
  },
  {
    title: "Group and Family Tours",
    description:
      "Flexible arrangements for couples, multi-generation families, student groups, and corporate retreats.",
  },
  {
    title: "Customer Support",
    description:
      "Accessible communication via phone, WhatsApp, and our Bhulta office from inquiry to return.",
  },
];

export const domesticHowItWorks: ProcessStep[] = [
  {
    step: 1,
    title: "Choose Your Destination",
    description:
      "Explore Bangladesh's beaches, hill tracts, tea gardens, haors, or heritage wonders.",
  },
  {
    step: 2,
    title: "Select Your Tour Package",
    description:
      "Review sample itineraries, durations, and demo pricing tailored to your group size.",
  },
  {
    step: 3,
    title: "Submit Your Booking Inquiry",
    description:
      "Share your preferred travel dates, traveler count, and special requirements online.",
  },
  {
    step: 4,
    title: "Our Team Contacts You",
    description:
      "An MRH Global Travel coordinator confirms availability, transport, and final arrangements with you.",
  },
];

export const domesticSampleReviews: DomesticCustomerReview[] = [
  {
    id: "dom-rev-1",
    name: "Tanvir Ahmed",
    location: "Narayanganj",
    tourName: "3 Days / 2 Nights Sajek Valley Tour",
    rating: 5,
    quote:
      "Sample review: Our family's Sajek trip was smoothly coordinated from bus boarding to the Chander Gari convoy and cottage check-in.",
    avatar: imageConfig.testimonials.client1,
    isDemo: true,
  },
  {
    id: "dom-rev-2",
    name: "Nabila Chowdhury",
    location: "Dhaka",
    tourName: "2 Days / 1 Night Srimangal Tea Garden Tour",
    rating: 5,
    quote:
      "Sample review: Loved the calm eco-resort recommendation and early morning Lawachara guide support. Transparent communication throughout.",
    avatar: imageConfig.testimonials.client2,
    isDemo: true,
  },
  {
    id: "dom-rev-3",
    name: "Shafiqul Alam",
    location: "Gazipur",
    tourName: "3 Days / 2 Nights Sundarbans Adventure",
    rating: 4.9,
    quote:
      "Sample review: Great coordination for Forest Department permits and cruiser cabin booking. Everything felt well-planned and safe.",
    avatar: imageConfig.testimonials.client3,
    isDemo: true,
  },
];

export const sampleDomesticBookingsData: DomesticTourBooking[] = [
  {
    id: "bk-1",
    bookingReference: "MRH-BD-20261201-4821",
    fullName: "Ariful Islam",
    email: "ariful.demo@example.com",
    phone: "+8801711000001",
    packageId: "pkg-sajek-3d2n",
    packageTitle: "3 Days / 2 Nights Sajek Valley Tour",
    destinationName: "Sajek Valley",
    travelDate: "2026-12-18",
    adults: 4,
    children: 1,
    totalTravelers: 5,
    estimatedAmount: 34200,
    specialRequests: "Prefer adjoining cloud-facing cottages.",
    internalNotes: "Sample inquiry record for admin UI preview.",
    status: "NEW",
    createdAt: "2026-12-01T09:15:00Z",
  },
  {
    id: "bk-2",
    bookingReference: "MRH-BD-20261129-3104",
    fullName: "Tasnim Sultana",
    email: "tasnim.demo@example.com",
    phone: "+8801811000002",
    packageId: "pkg-coxs-bazar-3d2n",
    packageTitle: "3 Days / 2 Nights Cox's Bazar Tour",
    destinationName: "Cox's Bazar",
    travelDate: "2026-12-25",
    adults: 2,
    children: 2,
    totalTravelers: 4,
    estimatedAmount: 29000,
    specialRequests: "Interested in domestic flight option from Dhaka.",
    internalNotes: "Quoted flight add-on via WhatsApp.",
    status: "CONTACTED",
    createdAt: "2026-11-29T14:30:00Z",
  },
  {
    id: "bk-3",
    bookingReference: "MRH-BD-20261125-7749",
    fullName: "Rakibul Hasan",
    email: "rakib.demo@example.com",
    phone: "+8801911000003",
    packageId: "pkg-bandarban-2d1n",
    packageTitle: "2 Days / 1 Night Bandarban Adventure",
    destinationName: "Bandarban",
    travelDate: "2026-12-11",
    adults: 6,
    children: 0,
    totalTravelers: 6,
    estimatedAmount: 34800,
    specialRequests: "Corporate group from Narayanganj.",
    internalNotes: "Transport and resort confirmed (sample).",
    status: "CONFIRMED",
    createdAt: "2026-11-25T11:00:00Z",
  },
  {
    id: "bk-4",
    bookingReference: "MRH-BD-20261120-2190",
    fullName: "Farzana Karim",
    email: "farzana.demo@example.com",
    phone: "+8801611000004",
    packageId: "pkg-srimangal-2d1n",
    packageTitle: "2 Days / 1 Night Srimangal Tea Garden Tour",
    destinationName: "Srimangal",
    travelDate: "2026-11-28",
    adults: 2,
    children: 0,
    totalTravelers: 2,
    estimatedAmount: 9600,
    specialRequests: "Quiet eco-cottage requested.",
    internalNotes: "Completed weekend tour smoothly.",
    status: "COMPLETED",
    createdAt: "2026-11-20T16:45:00Z",
  },
];

export function formatBdtPrice(amount: number): string {
  return `BDT ${amount.toLocaleString("en-US")}`;
}

export function buildBookingWhatsAppUrl(params: {
  fullName: string;
  packageTitle: string;
  destinationName: string;
  travelDate: string;
  totalTravelers: number;
  bookingReference: string;
  whatsappNumber?: string;
}): string {
  const num = params.whatsappNumber || "8801580384905";
  const text = [
    `Hello MRH Global Travel, I submitted a Domestic Tour Booking Inquiry:`,
    `• Booking Ref: ${params.bookingReference}`,
    `• Name: ${params.fullName}`,
    `• Package: ${params.packageTitle}`,
    `• Destination: ${params.destinationName}`,
    `• Preferred Travel Date: ${params.travelDate}`,
    `• Total Travelers: ${params.totalTravelers}`,
    `Please contact me to confirm availability and arrangements.`,
  ].join("\n");
  return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
}
