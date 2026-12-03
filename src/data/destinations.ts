import { imageConfig } from "@/config/images";
import type { DestinationItem } from "@/types";

export const destinationsData: DestinationItem[] = [
  {
    slug: "united-kingdom",
    name: "United Kingdom",
    code: "GB",
    flag: "🇬🇧",
    region: "Europe",
    image: imageConfig.destinations.uk,
    imageAlt: "London Big Ben and River Thames skyline in the United Kingdom",
    summary:
      "A premier destination for higher education, family visits, and international business travel.",
    visaCategories: ["Student Visa", "Standard Visitor Visa", "Skilled Work Guidance"],
    popularCities: ["London", "Manchester", "Birmingham", "Edinburgh"],
    processingNote:
      "UK visa applications require online submission, biometric enrollment at an authorized Visa Application Centre, and supporting financial/purpose records. Decisions are made solely by UK Visas and Immigration (UKVI).",
    consultancySupport: [
      "UKVI application form review and category guidance",
      "CAS & financial maintenance document check for students",
      "Visitor invitation, accommodation, and tie-to-home file organization",
      "VFS Global appointment and biometric preparation guidance",
    ],
  },
  {
    slug: "united-states",
    name: "United States",
    code: "US",
    flag: "🇺🇸",
    region: "North America",
    image: imageConfig.destinations.usa,
    imageAlt: "New York City skyline in the United States",
    summary:
      "Global hub for top-ranked universities, business conferences, and family tourism.",
    visaCategories: ["F-1 Student Visa", "B1/B2 Visit Visa", "Work Petition Guidance"],
    popularCities: ["New York", "Boston", "Chicago", "Los Angeles"],
    processingNote:
      "US non-immigrant visa applicants generally complete the DS-160 form and attend an in-person consular interview. Issuance is determined exclusively by the U.S. Embassy or Consulate.",
    consultancySupport: [
      "DS-160 accuracy review and interview slot guidance",
      "I-20 and SEVIS fee preparation steps for students",
      "Travel purpose and financial documentation checklist",
      "Mock consular interview readiness briefing",
    ],
  },
  {
    slug: "canada",
    name: "Canada",
    code: "CA",
    flag: "🇨🇦",
    region: "North America",
    image: imageConfig.destinations.canada,
    imageAlt: "Toronto city skyline in Canada",
    summary:
      "Renowned for welcoming multicultural campuses, scenic cities, and structured immigration pathways.",
    visaCategories: ["Study Permit", "Visitor Visa (TRV)", "Work Permit Guidance"],
    popularCities: ["Toronto", "Vancouver", "Montreal", "Ottawa"],
    processingNote:
      "Canadian visa and permit applications are assessed by Immigration, Refugees and Citizenship Canada (IRCC) with biometrics required for most applicants.",
    consultancySupport: [
      "IRCC portal checklist and statement of purpose structuring",
      "DLI admission & GIC / financial documentation review",
      "Family visit invitation & travel history presentation",
      "Biometrics instruction letter and VAC scheduling support",
    ],
  },
  {
    slug: "australia",
    name: "Australia",
    code: "AU",
    flag: "🇦🇺",
    region: "Oceania",
    image: imageConfig.destinations.australia,
    imageAlt: "Sydney Harbour and Opera House in Australia",
    summary:
      "Leading study and travel destination offering world-class universities and vibrant coastal cities.",
    visaCategories: ["Student Visa (Subclass 500)", "Visitor Visa (600)", "Work Guidance"],
    popularCities: ["Sydney", "Melbourne", "Brisbane", "Perth"],
    processingNote:
      "Australian visa applications are lodged online through ImmiAccount and evaluated solely by the Department of Home Affairs.",
    consultancySupport: [
      "Genuine Student (GS) statement preparation guidance",
      "CoE, OSHC health cover, and financial evidence checklist",
      "Visitor itinerary and sponsorship file review",
      "Health examination and biometric compliance guidance",
    ],
  },
  {
    slug: "malaysia",
    name: "Malaysia",
    code: "MY",
    flag: "🇲🇾",
    region: "Southeast Asia",
    image: imageConfig.destinations.malaysia,
    imageAlt: "Kuala Lumpur skyline and Petronas Towers in Malaysia",
    summary:
      "Popular regional choice for affordable international degrees, medical travel, and family holidays.",
    visaCategories: ["Student Pass (EMGS)", "Tourist eVisa", "Employment Pass Guidance"],
    popularCities: ["Kuala Lumpur", "Cyberjaya", "Penang", "Johor Bahru"],
    processingNote:
      "Malaysian student passes involve EMGS VAL approval prior to single-entry visa issuance, while short visits follow official eVisa or sticker visa rules.",
    consultancySupport: [
      "University offer & EMGS documentation guidance",
      "Tourist eVisa file review and flight/hotel itinerary prep",
      "Medical & business visit supporting document checks",
      "Pre-departure arrival & accommodation guidance",
    ],
  },
  {
    slug: "saudi-arabia",
    name: "Saudi Arabia",
    code: "SA",
    flag: "🇸🇦",
    region: "Middle East",
    image: imageConfig.destinations.saudiArabia,
    imageAlt: "Riyadh skyline and architecture in Saudi Arabia",
    summary:
      "Sacred home of Makkah and Madinah alongside rapidly growing commercial and employment centers.",
    visaCategories: ["Hajj & Umrah Visa", "Work Visa Guidance", "Family & Business Visit"],
    popularCities: ["Makkah", "Madinah", "Jeddah", "Riyadh"],
    processingNote:
      "Pilgrimage, work, and visit visas are regulated by Saudi ministries and authorized Tasheer / embassy channels.",
    consultancySupport: [
      "Umrah & Hajj travel documentation and preparation briefing",
      "Tasheer biometric appointment guidance",
      "Work visa medical, police clearance & attestation checklists",
      "Flight routing to Jeddah, Madinah, or Riyadh",
    ],
  },
  {
    slug: "united-arab-emirates",
    name: "United Arab Emirates",
    code: "AE",
    flag: "🇦🇪",
    region: "Middle East",
    image: imageConfig.destinations.uae,
    imageAlt: "Dubai skyline and Burj Khalifa in the United Arab Emirates",
    summary:
      "Global aviation crossroads for tourism, trade exhibitions, family visits, and career opportunities.",
    visaCategories: ["Tourist Visa (30/60 Days)", "Business Visit", "Employment Guidance"],
    popularCities: ["Dubai", "Abu Dhabi", "Sharjah"],
    processingNote:
      "UAE entry permits are issued by the Federal Authority for Identity, Citizenship, Customs & Port Security (ICP) or GDRFA Dubai.",
    consultancySupport: [
      "Short-term and multi-entry tourist visa file guidance",
      "Return air ticketing and hotel reservation planning",
      "Employment document attestation guidance",
      "Transit and stopover itinerary assistance",
    ],
  },
  {
    slug: "italy",
    name: "Italy",
    code: "IT",
    flag: "🇮🇹",
    region: "Europe (Schengen)",
    image: imageConfig.destinations.italy,
    imageAlt: "Historic architecture in Rome, Italy",
    summary:
      "Iconic European cultural destination and Schengen gateway for tourism, study, and seasonal or skilled work.",
    visaCategories: ["Schengen Tourist Visa", "Study Visa", "Work Nulla Osta Guidance"],
    popularCities: ["Rome", "Milan", "Venice", "Florence"],
    processingNote:
      "Italy is part of the Schengen Area. Visa decisions and Nulla Osta clearances depend entirely on Italian diplomatic and immigration authorities.",
    consultancySupport: [
      "Schengen checklist, travel insurance & itinerary preparation",
      "Italian university pre-enrollment & DOV guidance",
      "Work visa Nulla Osta supporting document checklist",
      "VFS appointment preparation and file verification",
    ],
  },
];

export function getDestinationBySlug(slug: string): DestinationItem | undefined {
  return destinationsData.find((d) => d.slug === slug);
}
