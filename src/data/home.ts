import { MessageSquare, Phone, Bot, Calendar, BarChart3, Zap } from "lucide-react";

export const homeTabs = [
  "PATIENT ENGAGEMENT",
  "BOOKING MANAGEMENT",
  "AI-POWERED OPS",
  "BROADCAST & CAMPAIGN",
  "INTEGRATION & DATA",
];

export const homeTabContent = [
  {
    title: "Omnichannel Patient Communication Across Every Channel",
    subtitle: "WhatsApp, Instagram, phone, web chat, and more. One conversation thread per patient.",
    image: "/assets/shared-omnichannel-inbox.png",
    imageAlt: "Omnichannel patient inbox",
    features: [
      { heading: "Unified Patient Inbox", text: "WhatsApp, Instagram, Facebook, LinkedIn, Snapchat, TikTok, and web chat feed into a single patient timeline. Every inquiry captured, every conversation contextualized, every team member working from the same view." },
      { heading: "Full Ad Attribution Built In", text: "Google Ads and Meta lead forms auto-ingest with UTM, campaign, keyword, and GCLID/FBCLID preserved on every lead. Revenue tracked from first click to booked appointment." },
    ],
  },
  {
    title: "Intelligent Appointment Booking with Real-Time EMR Sync",
    subtitle: "From patient inquiry to confirmed appointment in seconds. Fully synced with your EMR.",
    image: "/assets/shared-patient-booking.png",
    imageAlt: "Patient appointment booking",
    features: [
      { heading: "Coordinator-Led Booking", text: "Filter live EMR slots by doctor, department, service, and branch. Confirm with MRN and visit ID. WhatsApp confirmation sent automatically. Zero double entry, zero scheduling conflicts." },
      { heading: "AI-Led Booking", text: "AI agents qualify patient intent, offer best available slots, and book directly into your EMR. Patients confirm in one tap. Automated reminders at 24 hours and 12 hours reduce no-shows and keep your schedule full." },
    ],
  },
  {
    title: "AI Agents That Handle Patient Operations Around the Clock",
    subtitle: "60 to 90 percent of routine patient queries handled without staff involvement.",
    image: "/assets/ai-agents-hero.png",
    imageAlt: "AI agents handling patient operations",
    features: [
      { heading: "Chat AI Agent", text: "Responds instantly on WhatsApp, Instagram, and web, 24/7, in the patient's preferred language. Qualifies intent, books via EMR, sends reminders, and recaptures no-shows. Leads are booked within minutes of first contact." },
      { heading: "Voice AI Agent", text: "Screen pop with patient context, real-time transcript, bilingual handling, and live EMR booking. Every call logged, summarized, and followed up automatically. Missed calls trigger instant recovery workflows." },
    ],
  },
  {
    title: "Automated Patient Reactivation and Campaign Management",
    subtitle: "Reach dormant patients, drive recall visits, and measure campaign ROI across every channel.",
    image: "/assets/campaigns-hero.png",
    imageAlt: "Campaign management dashboard",
    features: [
      { heading: "Lifecycle Reactivation Campaigns", text: "6-month recall, inactive patient outreach, seasonal promotions, and post-visit follow-ups. All automated through WhatsApp with consent controls. Revenue generated from your existing patient base without manual effort." },
      { heading: "Full Campaign Attribution", text: "Delivery rates, open rates, response rates, and booking conversions tracked per campaign. Measure ROI before allocating your next campaign budget." },
    ],
  },
  {
    title: "Unified Healthcare Data with Full Revenue Attribution",
    subtitle: "EMR sync, ad platform ingestion, and end-to-end revenue tracking in one platform.",
    image: "/assets/integrations-hero.png",
    imageAlt: "Integrations and data connections",
    features: [
      { heading: "Bidirectional EMR Sync", text: "Bookings, cancellations, and patient data sync in real time with your EMR. One source of truth across all systems. No double entry, no sync errors, no middleware required." },
      { heading: "Ad-to-Revenue Attribution", text: "Google Ads, Meta, LinkedIn, and TikTok lead forms auto-ingest with UTM, campaign, and keyword data. Full funnel visibility from click to lead to booking to collected revenue." },
    ],
  },
];

export const platformPillars = [
  { icon: MessageSquare, title: "Omnichannel Inbox", desc: "All channels, one patient timeline", to: "/chat" },
  { icon: Phone, title: "Cloud Voice", desc: "Native cloud calling with screen pop and recording", to: "/voice" },
  { icon: Bot, title: "AI Agents", desc: "24/7 patient engagement, chat and voice", to: "/ai-agents" },
  { icon: Calendar, title: "Bookings", desc: "Real-time EMR sync with WhatsApp confirmations", to: "/bookings" },
  { icon: BarChart3, title: "Analytics", desc: "Ad click to revenue, fully attributed", to: "/analytics" },
  { icon: Zap, title: "Automations", desc: "Reminders, follow-ups, and recall on autopilot", to: "/automations" },
];
