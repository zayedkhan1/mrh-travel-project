import { imageConfig } from "@/config/images";
import type {
  ProcessStep,
  TeamMember,
  TestimonialItem,
  WhyChooseItem,
} from "@/types";

export const whyChooseData: WhyChooseItem[] = [
  {
    id: "professional-consultancy",
    title: "Professional Consultancy",
    description:
      "Structured, country-specific advice from experienced travel and visa coordinators who stay aligned with current guidelines.",
    icon: "shield-check",
  },
  {
    id: "customer-focused",
    title: "Customer-Focused Support",
    description:
      "Every traveler, student, and pilgrim receives attentive guidance tailored to their timeline, background, and travel purpose.",
    icon: "users",
  },
  {
    id: "transparent-guidance",
    title: "Transparent Guidance",
    description:
      "Honest expectations with clear checklists and zero false promises — we never claim guaranteed visa approvals.",
    icon: "file-check",
  },
  {
    id: "international-assistance",
    title: "International Travel Assistance",
    description:
      "End-to-end support spanning Asia, the Middle East, Europe, North America, and Oceania under one roof.",
    icon: "globe-2",
  },
  {
    id: "dedicated-service",
    title: "Dedicated Customer Service",
    description:
      "Accessible communication via our Bhulta office, phone, email, and WhatsApp from initial inquiry to departure.",
    icon: "headphones",
  },
  {
    id: "personalized-solutions",
    title: "Personalized Solutions",
    description:
      "Whether planning a family holiday, sacred pilgrimage, or higher study abroad, your itinerary and checklist fit your exact needs.",
    icon: "compass",
  },
];

export const processStepsData: ProcessStep[] = [
  {
    step: 1,
    title: "Contact Our Team",
    description:
      "Reach us online, by phone, or at our Bhulta office to share your destination and travel goal.",
  },
  {
    step: 2,
    title: "Discuss Your Requirements",
    description:
      "A consultant reviews your profile, preferred timeline, and the specific service category you need.",
  },
  {
    step: 3,
    title: "Receive Professional Guidance",
    description:
      "Get a clear document checklist, application roadmap, or flight itinerary options tailored to your case.",
  },
  {
    step: 4,
    title: "Proceed With Your Application or Booking",
    description:
      "Move forward confidently with organized files, appointment support, and pre-departure coordination.",
  },
];

export const testimonialsData: TestimonialItem[] = [
  {
    id: "demo-1",
    name: "Mahmudul Hasan",
    location: "Dhaka, Bangladesh",
    service: "Student Consultancy (UK)",
    quote:
      "Sample review: The counselors walked me through every document for my UK university application and student visa checklist clearly and patiently.",
    avatar: imageConfig.testimonials.client1,
    isDemo: true,
  },
  {
    id: "demo-2",
    name: "Farhana Akter",
    location: "Narayanganj, Bangladesh",
    service: "Umrah Travel Assistance",
    quote:
      "Sample review: Everything for our family's Umrah preparation — from documentation guidance to flight coordination — felt calm, respectful, and well-organized.",
    avatar: imageConfig.testimonials.client2,
    isDemo: true,
  },
  {
    id: "demo-3",
    name: "Tariqul Islam",
    location: "Gazipur, Bangladesh",
    service: "Visit Visa & Air Ticketing",
    quote:
      "Sample review: Transparent advice without exaggerated claims. They reviewed my visit visa file thoroughly and arranged smooth flight connections.",
    avatar: imageConfig.testimonials.client3,
    isDemo: true,
  },
];

export const teamMembersData: TeamMember[] = [
  {
    id: "team-1",
    name: "Md. Rafiqul Haque",
    role: "Managing Director & Lead Consultant",
    specialty: "International Travel & Corporate Strategy",
    bio: "Sample profile: Oversees agency operations, quality assurance, and client consultancy standards across all six travel divisions.",
    avatar: imageConfig.team.member1,
    isDemo: true,
  },
  {
    id: "team-2",
    name: "Nusrat Jahan",
    role: "Senior Student Consultancy Advisor",
    specialty: "UK, Canada & Australia Admissions",
    bio: "Sample profile: Guides prospective students on course selection, application files, and student visa documentation.",
    avatar: imageConfig.team.member2,
    isDemo: true,
  },
  {
    id: "team-3",
    name: "Kamrul Hasan",
    role: "Hajj & Umrah Coordinator",
    specialty: "Pilgrimage Logistics & Saudi Travel",
    bio: "Sample profile: Assists pilgrims and families with Umrah/Hajj preparation checklists, visa steps, and travel logistics.",
    avatar: imageConfig.team.member3,
    isDemo: true,
  },
  {
    id: "team-4",
    name: "Sadia Rahman",
    role: "Visa & Ticketing Specialist",
    specialty: "Schengen, Middle East & Flight Routing",
    bio: "Sample profile: Handles visit and work visa file verification alongside domestic and international flight inquiries.",
    avatar: imageConfig.team.member4,
    isDemo: true,
  },
];

export const companyValues = [
  {
    title: "Integrity & Honesty",
    description:
      "We give realistic, compliant guidance and never make false promises regarding visa outcomes or job placements.",
  },
  {
    title: "Attention to Detail",
    description:
      "Careful review of forms, dates, and supporting records helps minimize preventable errors during submission.",
  },
  {
    title: "Respectful Service",
    description:
      "Whether assisting a first-time pilgrim or a graduate applicant, we treat every journey with dignity and care.",
  },
  {
    title: "Continuous Learning",
    description:
      "Our team tracks evolving embassy checklists, airline rules, and university intake timelines to guide clients accurately.",
  },
];
