import { imageConfig } from "@/config/images";
import type { BlogCategory, BlogPost } from "@/types";

export const blogCategories: BlogCategory[] = [
  "Travel Tips",
  "Visa Updates",
  "Study Abroad",
  "Hajj & Umrah",
  "International Travel",
];

export const blogPostsData: BlogPost[] = [
  {
    slug: "preparing-strong-student-visa-file-2026",
    title: "How to Organize a Clear & Complete Student Visa File",
    excerpt:
      "A practical checklist for prospective international students preparing academic transcripts, financial statements, and purpose letters before submission.",
    category: "Study Abroad",
    author: "MRH Editorial Team",
    authorRole: "Education Consultancy Desk",
    publishedAt: "November 18, 2026",
    readTime: "5 min read",
    coverImage: imageConfig.blog.post1,
    coverAlt: "Students walking on a university campus",
    featured: true,
    content: [
      "Preparing for international study involves far more than receiving a university offer letter. Embassy case officers look for clarity, consistency, and verifiable supporting records across your entire application.",
      "Start by organizing your academic certificates, transcripts, and English proficiency scores in chronological order. Make sure every name, passport number, and date matches across all educational and identity records.",
      "Financial documentation is equally important. Bank statements, sponsor letters, and source-of-funds explanations should be clean, readable, and aligned with the destination country's official maintenance guidelines.",
      "Finally, write an authentic Statement of Purpose (SOP) or Genuine Student response that clearly explains why you chose your course, how it connects to your previous background, and what your realistic career goals are after graduation.",
      "Remember that admission and visa decisions always remain with the respective universities and immigration authorities. Working with a qualified counselor simply ensures your file is complete and well-presented before you apply.",
    ],
  },
  {
    slug: "essential-checklist-first-time-umrah-pilgrims",
    title: "Essential Preparation Checklist for First-Time Umrah Pilgrims",
    excerpt:
      "From passport validity and health readiness to packing modestly and understanding travel logistics between Makkah and Madinah.",
    category: "Hajj & Umrah",
    author: "MRH Pilgrimage Desk",
    authorRole: "Hajj & Umrah Support",
    publishedAt: "November 10, 2026",
    readTime: "6 min read",
    coverImage: imageConfig.blog.post2,
    coverAlt: "Courtyard of Masjid al-Haram in Makkah",
    content: [
      "Embarking on Umrah is a deeply meaningful spiritual milestone. Thoughtful physical and logistical preparation allows pilgrims to focus more fully on worship and reflection.",
      "Before starting your application, confirm your passport has at least six months of validity beyond your planned return date, and check current vaccination or health requirements announced by Saudi authorities.",
      "Pack lightweight, breathable clothing alongside comfortable walking footwear, as daily movement around the Haramain and hotel areas can involve considerable walking.",
      "Keep digital and printed copies of your passport, visa documentation, hotel details, and emergency contacts in a secure pouch. Planning airport transfers and intercity travel between Jeddah, Makkah, and Madinah in advance also brings peace of mind for families and elderly pilgrims.",
    ],
  },
  {
    slug: "common-mistakes-to-avoid-visit-visa-applications",
    title: "5 Common Mistakes Travelers Make on Visit Visa Applications",
    excerpt:
      "Avoid preventable delays and confusion by ensuring consistent itineraries, clear financial explanations, and accurate application forms.",
    category: "Visa Updates",
    author: "MRH Visa Advisory",
    authorRole: "Worldwide Visa Processing",
    publishedAt: "October 29, 2026",
    readTime: "4 min read",
    coverImage: imageConfig.blog.post3,
    coverAlt: "Passport and visa documents on a desk",
    content: [
      "Many visit visa refusals or processing delays stem not from eligibility issues, but from incomplete paperwork or inconsistent travel details.",
      "First, avoid submitting mismatched dates between your application form, leave letter, flight itinerary, and hotel bookings. Every document should tell the exact same travel story.",
      "Second, large unexplained bank deposits right before applying often raise questions. Clear, consistent banking history and transparent income proofs are always preferable.",
      "Third, ensure employer NOC letters, business trade licenses, or family tie proofs are properly formatted and signed. Never submit altered or unverified documents — honesty and accuracy are critical in every embassy submission.",
    ],
  },
  {
    slug: "smart-international-flight-booking-tips",
    title: "Smart Flight Planning: Baggage, Transit Visas & Layover Timing",
    excerpt:
      "What international passengers should double-check before confirming airline tickets for study, business, or family travel.",
    category: "Travel Tips",
    author: "MRH Ticketing Desk",
    authorRole: "Air Ticketing Services",
    publishedAt: "October 14, 2026",
    readTime: "4 min read",
    coverImage: imageConfig.blog.post4,
    coverAlt: "Airplane wing in flight over clouds",
    content: [
      "Choosing the right flight itinerary goes beyond finding a convenient departure day. Transit rules, baggage allowances, and connection buffers matter enormously on international routes.",
      "Always verify whether a transit airport requires an airport transit visa for your passport nationality, especially when traveling through Schengen hubs, the UK, or North America.",
      "Allow sufficient layover time—ideally at least three hours for international-to-international terminal transfers—and confirm whether checked luggage is tagged through to your final destination.",
      "Students and families traveling with extra luggage can often benefit from asking a ticketing specialist about student fare baggage allowances or flexible date-change conditions before issuing the ticket.",
    ],
  },
  {
    slug: "schengen-visit-visa-planning-guide",
    title: "Planning a Schengen Trip: Understanding Multi-Country Rules",
    excerpt:
      "Learn how main-destination rules, travel medical insurance, and embassy appointment lead times work when visiting Europe.",
    category: "International Travel",
    author: "MRH Travel Desk",
    authorRole: "International Travel Consultancy",
    publishedAt: "September 28, 2026",
    readTime: "5 min read",
    coverImage: imageConfig.blog.post5,
    coverAlt: "Travel map and camera on wooden table",
    content: [
      "When planning to visit more than one European country within the Schengen Area, travelers must apply through the embassy or consulate of their main destination—usually the country where they will spend the longest number of nights.",
      "If stays are equal in duration across countries, the application is generally submitted to the country of first entry.",
      "Plan well ahead of your intended travel date, as VFS and embassy appointment slots can fill quickly during peak spring and summer travel seasons. Ensure your Schengen travel medical insurance covers the minimum required coverage across all member states.",
    ],
  },
  {
    slug: "verifying-overseas-employment-documentation",
    title: "Understanding Work Visa Documentation & Verification Basics",
    excerpt:
      "Key compliance steps every prospective overseas worker should know regarding contracts, attestations, and official channels.",
    category: "Visa Updates",
    author: "MRH Consultancy Team",
    authorRole: "Work Visa Advisory",
    publishedAt: "September 12, 2026",
    readTime: "5 min read",
    coverImage: imageConfig.blog.post6,
    coverAlt: "Corporate glass office buildings",
    content: [
      "Pursuing employment abroad requires careful attention to official legal procedures in both the home country and the destination country.",
      "Always verify that an employment offer or sponsorship permit comes from a legitimate, verifiable employer and follows government-approved channels.",
      "Prepare core personal records early—such as educational certificates, experience letters, police clearance, and medical test reports—so attestation and embassy submission steps proceed smoothly once official authorization is in place.",
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPostsData.find((post) => post.slug === slug);
}
