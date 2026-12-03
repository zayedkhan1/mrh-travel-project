export interface NavChildItem {
  label: string;
  href: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChildItem[];
}

export const siteConfig = {
  companyName: "MRH Global Travel",
  shortName: "MRH Global",
  tagline: "Guiding your journey, building your dreams.",
  description:
    "MRH Global Travel is an international travel consultancy and visa guidance agency based in Narayanganj, Bangladesh — assisting clients with Hajj & Umrah, student consultancy, visit and work visas, air ticketing, worldwide visa processing, and domestic Bangladesh tours.",
  contact: {
    phoneDisplay: "+880 1580-384905",
    phoneRaw: "+8801580384905",
    phoneHref: "tel:+8801580384905",
    whatsappNumber: "8801580384905",
    whatsappHref: "https://wa.me/8801580384905",
    email: "mrhglobaltravel176@gmail.com",
    emailHref: "mailto:mrhglobaltravel176@gmail.com",
    address:
      "Shop 315, 3rd Floor, Mohattam Shopping Centre, Bhulta-1460, Rupganj, Narayanganj, Bangladesh.",
    shortAddress:
      "Shop 315, 3rd Floor, Mohattam Shopping Centre, Bhulta-1460, Rupganj, Narayanganj",
    businessHours: [
      { days: "Saturday – Thursday", hours: "9:30 AM – 7:30 PM (BST)" },
      { days: "Friday", hours: "Closed (By Prior Appointment Only)" },
    ],
  },
  socialLinks: [
    { label: "Facebook", href: "https://facebook.com", key: "facebook" as const },
    { label: "Instagram", href: "https://instagram.com", key: "instagram" as const },
    { label: "LinkedIn", href: "https://linkedin.com", key: "linkedin" as const },
    { label: "YouTube", href: "https://youtube.com", key: "youtube" as const },
  ],
  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    {
      label: "Services",
      href: "/services",
      children: [
        {
          label: "All Services Overview",
          href: "/services",
          description: "Explore our six core travel & consultancy divisions",
        },
        {
          label: "Hajj & Umrah",
          href: "/services/hajj-umrah",
          description: "Sacred pilgrimage guidance & travel assistance",
        },
        {
          label: "Student Consultancy",
          href: "/services/student-consultancy",
          description: "International education & student visa support",
        },
        {
          label: "Visit Visa",
          href: "/services/visit-visa",
          description: "Tourist & family visit visa file guidance",
        },
        {
          label: "Work Visa",
          href: "/services/work-visa",
          description: "Overseas employment visa documentation guidance",
        },
        {
          label: "Air Ticketing",
          href: "/services/air-ticketing",
          description: "Domestic & international flight reservation assistance",
        },
        {
          label: "Worldwide Visa Processing",
          href: "/services/visa-processing",
          description: "Global visa documentation & appointment support",
        },
      ],
    },
    {
      label: "Domestic Tours",
      href: "/bangladesh-tours",
      children: [
        {
          label: "Explore Bangladesh",
          href: "/bangladesh-tours",
          description: "Discover scenic regions & domestic travel experiences",
        },
        {
          label: "Popular Destinations",
          href: "/bangladesh-tours#destinations",
          description: "16 iconic destinations across Bangladesh",
        },
        {
          label: "Tour Packages",
          href: "/domestic-packages",
          description: "Browse curated domestic tour itineraries & demo pricing",
        },
        {
          label: "Weekend Tours",
          href: "/domestic-packages?category=Weekend+Getaways",
          description: "Short 2-day escapes from Dhaka & Narayanganj",
        },
        {
          label: "Family Tours",
          href: "/domestic-packages?category=Family+Tours",
          description: "Comfortable group & family-friendly holiday plans",
        },
        {
          label: "Adventure Tours",
          href: "/domestic-packages?category=Adventure+Tours",
          description: "Hill tracks, waterfalls, haors & wildlife trails",
        },
      ],
    },
    { label: "Destinations", href: "/destinations" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Explore Bangladesh", href: "/bangladesh-tours" },
    { label: "Domestic Tour Packages", href: "/domestic-packages" },
    { label: "International Destinations", href: "/destinations" },
    { label: "Travel Blog", href: "/blog" },
    { label: "FAQ", href: "/faq" },
    { label: "Apply Now", href: "/apply" },
    { label: "Contact Us", href: "/contact" },
  ],
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
  ],
  disclaimers: {
    visa: "MRH Global Travel provides professional consultancy, documentation guidance, and application assistance. Final visa decisions, processing timelines, and entry approvals rest solely with the respective embassy, consulate, or immigration authority.",
    testimonials:
      "Sample client profiles and review summaries shown below are placeholder demo content pending verified client publications.",
    domesticTour:
      "All domestic tour prices, ratings, and available dates displayed are sample/demo figures. Submitting a booking request sends an inquiry — our team will contact you to confirm transport, hotel availability, and final pricing.",
  },
} as const;
