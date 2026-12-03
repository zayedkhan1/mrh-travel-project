export type ServiceSlug =
  | "hajj-umrah"
  | "student-consultancy"
  | "visit-visa"
  | "work-visa"
  | "air-ticketing"
  | "visa-processing";

export type ServiceIconKey =
  | "kaaba"
  | "graduation-cap"
  | "globe"
  | "briefcase"
  | "plane"
  | "passport";

export interface ServiceItem {
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  longDescription: string;
  href: string;
  icon: ServiceIconKey;
  image: string;
  imageAlt: string;
  highlights: string[];
  disclaimer?: string;
}

export interface DestinationItem {
  slug: string;
  name: string;
  code: string;
  flag: string;
  region: string;
  image: string;
  imageAlt: string;
  summary: string;
  visaCategories: string[];
  popularCities: string[];
  processingNote: string;
  consultancySupport: string[];
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  icon:
    | "shield-check"
    | "users"
    | "file-check"
    | "globe-2"
    | "headphones"
    | "compass";
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  service: string;
  quote: string;
  avatar: string;
  isDemo: true;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  avatar: string;
  isDemo: true;
}

export type BlogCategory =
  | "Travel Tips"
  | "Visa Updates"
  | "Study Abroad"
  | "Hajj & Umrah"
  | "International Travel";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  author: string;
  authorRole: string;
  publishedAt: string;
  readTime: string;
  coverImage: string;
  coverAlt: string;
  featured?: boolean;
  content: string[];
}

export type FaqCategory =
  | "Hajj & Umrah"
  | "Student Consultancy"
  | "Visit Visa"
  | "Work Visa"
  | "Air Ticketing"
  | "Worldwide Visa Processing";

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

/* ============================================================================
 * Bangladesh Domestic Tourism & Booking Types
 * ========================================================================== */

export type DomesticTourCategory =
  | "Adventure Tours"
  | "Beach Tours"
  | "Mountain Tours"
  | "Family Tours"
  | "Couple Tours"
  | "Cultural Tours"
  | "Nature & Wildlife"
  | "Weekend Getaways";

export interface DomesticDestinationFaq {
  question: string;
  answer: string;
}

export interface DomesticDestination {
  id: string;
  name: string;
  slug: string;
  district: string;
  region: string;
  shortDescription: string;
  description: string;
  coverImage: string;
  coverAlt: string;
  gallery: string[];
  attractions: string[];
  bestTimeToVisit: string;
  travelTips: string[];
  estimatedBudget: string;
  recommendedDuration: string;
  transportationInfo: string;
  accommodationInfo: string;
  faqs: DomesticDestinationFaq[];
  mapPosition: {
    x: number; // percentage 0-100 on Bangladesh map canvas
    y: number; // percentage 0-100 on Bangladesh map canvas
  };
  isFeatured: boolean;
}

export interface DomesticTourItineraryDay {
  day: number;
  title: string;
  activities: string[];
  meals?: string;
  overnight?: string;
}

export interface DomesticTourPackage {
  id: string;
  title: string;
  slug: string;
  destinationId: string;
  destinationSlug: string;
  destinationName: string;
  shortDescription: string;
  description: string;
  coverImage: string;
  coverAlt: string;
  gallery: string[];
  duration: string;
  durationDays: number;
  pricePerPerson: number; // Demo pricing in BDT
  childPricePerPerson: number; // Demo child pricing in BDT
  minTravelers: number;
  maxTravelers: number;
  category: DomesticTourCategory;
  sampleRating: number;
  sampleReviewCount: number;
  hotelInfo: string;
  transportationDetails: string;
  itinerary: DomesticTourItineraryDay[];
  includedServices: string[];
  excludedServices: string[];
  availableDates: string[];
  importantInstructions: string[];
  cancellationPolicy: string;
  faqs: DomesticDestinationFaq[];
  isFeatured: boolean;
  isActive: boolean;
}

export type DomesticBookingStatus =
  | "NEW"
  | "CONTACTED"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED";

export interface DomesticTourBooking {
  id: string;
  bookingReference: string;
  fullName: string;
  email: string;
  phone: string;
  packageId: string;
  packageTitle: string;
  destinationName: string;
  travelDate: string;
  adults: number;
  children: number;
  totalTravelers: number;
  estimatedAmount: number;
  specialRequests?: string;
  additionalMessage?: string;
  internalNotes?: string;
  status: DomesticBookingStatus;
  createdAt: string;
}

export interface DomesticCustomerReview {
  id: string;
  name: string;
  location: string;
  tourName: string;
  rating: number;
  quote: string;
  avatar: string;
  isDemo: true;
}
