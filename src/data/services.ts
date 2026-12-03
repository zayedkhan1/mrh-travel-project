import { imageConfig } from "@/config/images";
import type { ServiceItem } from "@/types";

export const servicesData: ServiceItem[] = [
  {
    slug: "hajj-umrah",
    title: "Hajj & Umrah",
    shortTitle: "Hajj & Umrah",
    tagline: "Respectful, organized guidance for your sacred journey.",
    description: "Guidance and assistance for sacred journeys.",
    longDescription:
      "We provide attentive, respectful travel coordination and documentation guidance for pilgrims preparing for Hajj and Umrah — helping families and individuals organize visa files, flights, and travel logistics with clarity and care.",
    href: "/services/hajj-umrah",
    icon: "kaaba",
    image: imageConfig.services.hajjUmrah,
    imageAlt: "Masjid al-Haram in Makkah during pilgrimage",
    highlights: [
      "Umrah & Hajj travel preparation checklists",
      "Visa documentation & biometric appointment guidance",
      "Flight routing and accommodation coordination support",
      "Ground transport planning between Makkah and Madinah",
    ],
    disclaimer:
      "Visa issuance, seasonal quotas, and official pilgrimage regulations are governed solely by the Ministry of Hajj and Umrah and relevant Saudi authorities.",
  },
  {
    slug: "student-consultancy",
    title: "Student Consultancy",
    shortTitle: "Student Consultancy",
    tagline: "Structured academic and student visa guidance worldwide.",
    description: "Guidance for international education and student visa applications.",
    longDescription:
      "Our student consultancy team guides prospective students through destination selection, program shortlisting, university application preparation, scholarship research, and student visa documentation checklists.",
    href: "/services/student-consultancy",
    icon: "graduation-cap",
    image: imageConfig.services.studentConsultancy,
    imageAlt: "University campus graduation and international study",
    highlights: [
      "Country & academic program shortlisting",
      "University application and SOP documentation review",
      "Student visa checklist and financial file guidance",
      "Pre-departure briefing and flight planning",
    ],
    disclaimer:
      "Admission offers, scholarships, and student visa approvals are decided exclusively by the respective universities and destination country immigration authorities.",
  },
  {
    slug: "visit-visa",
    title: "Visit Visa",
    shortTitle: "Visit Visa",
    tagline: "Clear file preparation for tourism and family visits.",
    description: "Assistance with travel visa application processes.",
    longDescription:
      "Whether visiting family abroad or planning an international holiday, we assist travelers in organizing invitation letters, travel itineraries, financial documents, and embassy application submissions accurately.",
    href: "/services/visit-visa",
    icon: "globe",
    image: imageConfig.services.visitVisa,
    imageAlt: "International travel planning with map and passport",
    highlights: [
      "Country-specific tourist & family visit checklists",
      "Application form review and itinerary structuring",
      "Embassy / VFS appointment scheduling assistance",
      "Travel insurance & flight reservation guidance",
    ],
    disclaimer:
      "Document requirements and visa outcomes depend entirely on the destination country's embassy or immigration authorities.",
  },
  {
    slug: "work-visa",
    title: "Work Visa",
    shortTitle: "Work Visa",
    tagline: "Transparent documentation guidance for overseas employment.",
    description: "Guidance for overseas employment and work visa applications.",
    longDescription:
      "We help applicants verify document checklists, prepare attestation requirements, and understand legitimate work visa submission procedures after receiving valid employment authorization or sponsorship.",
    href: "/services/work-visa",
    icon: "briefcase",
    image: imageConfig.services.workVisa,
    imageAlt: "Modern corporate financial district skyline",
    highlights: [
      "Work permit & employment document checklist review",
      "Document attestation and translation guidance",
      "Embassy submission & medical scheduling guidance",
      "Clear briefing on official compliance requirements",
    ],
    disclaimer:
      "MRH Global Travel does not guarantee employment placement or work visa approval. All employment visas require legitimate employer sponsorship and authority approval.",
  },
  {
    slug: "air-ticketing",
    title: "Air Ticketing",
    shortTitle: "Air Ticketing",
    tagline: "Personalized domestic and international flight assistance.",
    description: "Assistance with domestic and international flight reservations.",
    longDescription:
      "Submit your travel dates, preferred cabin class, and destination to receive personalized route options, multi-city itinerary planning, baggage guidance, and reservation support from our ticketing specialists.",
    href: "/services/air-ticketing",
    icon: "plane",
    image: imageConfig.services.airTicketing,
    imageAlt: "Commercial airplane wing above clouds at sunrise",
    highlights: [
      "Domestic and international route planning",
      "One-way, round-trip, and multi-city itinerary inquiries",
      "Student, family, and group travel coordination",
      "Schedule change & baggage allowance guidance",
    ],
    disclaimer:
      "Flight fares and seat availability are subject to airline inventory at the time of inquiry and booking confirmation.",
  },
  {
    slug: "visa-processing",
    title: "Worldwide Visa Processing",
    shortTitle: "Worldwide Visa Processing",
    tagline: "Comprehensive visa consultancy across global destinations.",
    description: "Visa application guidance for destinations around the world.",
    longDescription:
      "From Schengen countries and the UK to North America, the Middle East, and Asia-Pacific, we guide travelers through category selection, document verification, and embassy submission workflows.",
    href: "/services/visa-processing",
    icon: "passport",
    image: imageConfig.services.visaProcessing,
    imageAlt: "Passport and official travel visa documentation desk",
    highlights: [
      "Tourist, business, family, and transit visa categories",
      "Thorough document audit prior to submission",
      "Cover letter and travel plan structuring",
      "Tracking guidance until passport collection",
    ],
    disclaimer:
      "We provide consultancy and application preparation support only; visa approval is never guaranteed and remains the sole decision of issuing authorities.",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((service) => service.slug === slug);
}
