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
    title: "One conversation per patient, across every channel",
    subtitle: "Most teams ramp in ~15 minutes.",
    image: "/assets/shared-omnichannel-inbox.png",
    imageAlt: "Omnichannel patient inbox",
    features: [
      { heading: "One Inbox, Every Channel", text: "WhatsApp, Instagram, Facebook, LinkedIn, Snapchat, TikTok, web chat, and website widget — all in a single patient timeline with full history and attachments." },
      { heading: "Ads Auto-Ingestion", text: "Google Ads and Meta lead forms auto-ingest with source attribution intact. UTM, campaign, keyword, and GCLID/FBCLID preserved on every lead." },
    ],
  },
  {
    title: "Two booking flows: coordinator-led and AI-led",
    subtitle: "From inquiry to booked appointment in seconds.",
    image: "/assets/shared-patient-booking.png",
    imageAlt: "Patient appointment booking",
    features: [
      { heading: "Coordinator-Led Booking", text: "Filter live EMR slots by doctor, department, service, branch. Select patient from Contact 360, confirm with MRN and visit ID, and send WhatsApp confirmation." },
      { heading: "AI-Led Booking", text: "AI agent offers best slots based on patient intent. Patient taps to confirm. Zavis creates the appointment in EMR and sends reminders automatically." },
    ],
  },
  {
    title: "Chat and Voice AI agents that handle 60-90% of operations",
    subtitle: "Complex cases escalate to humans in under 10 seconds.",
    image: "/assets/captain-hero.png",
    imageAlt: "AI agents and Captain knowledge base",
    features: [
      { heading: "Chat AI Agent", text: "Brand-tuned, connected to WhatsApp, Instagram, Facebook, LinkedIn, Snapchat, and web. Qualifies intent, books via EMR, handles reminders and no-show recapture." },
      { heading: "Voice AI Agent", text: "Screen pop at answer, real-time transcript, bilingual handling, live booking in EMR, auto-summary, and sentiment analysis." },
    ],
  },
  {
    title: "Reach the right patients at the right time",
    subtitle: "Consent-aware, compliant, and trackable.",
    image: "/assets/campaigns-hero.png",
    imageAlt: "Campaign management dashboard",
    features: [
      { heading: "Cohort Broadcasting", text: "Segment by service, branch, language, or doctor preference. Send approved WhatsApp templates with full ROI tracking." },
      { heading: "Lifecycle Automations", text: "Confirmations, reminders, post-visit follow-ups, recall campaigns, and reactivation sequences — all automated." },
    ],
  },
  {
    title: "Connect your EMR, ad platforms, and payment systems",
    subtitle: "No middleware, no consultants.",
    image: "/assets/integrations-hero.png",
    imageAlt: "Integrations and data connections",
    features: [
      { heading: "EMR Integration", text: "Two-way sync with your EMR for patient data, schedules, MRN matching, and visit outcomes. One shared source of truth." },
      { heading: "Ad Platform Attribution", text: "Google Ads, Meta, LinkedIn lead forms auto-ingest with UTM, campaign, and keyword data. Track click-to-revenue end to end." },
    ],
  },
];

export const platformPillars = [
  { icon: MessageSquare, title: "Omnichannel Inbox", desc: "WhatsApp, Instagram, Facebook, LinkedIn, Snapchat, TikTok, web chat", to: "/chat" },
  { icon: Phone, title: "Cloud Voice", desc: "Native CTI, screen pop, sentiment analysis", to: "/voice" },
  { icon: Bot, title: "AI Agents", desc: "Chat + Voice AI agents, brand-tuned", to: "/ai-agents" },
  { icon: Calendar, title: "Bookings", desc: "Live EMR schedules, two-way writeback", to: "/bookings" },
  { icon: BarChart3, title: "Analytics", desc: "Ads-to-revenue, full funnel attribution", to: "/analytics" },
  { icon: Zap, title: "Automations", desc: "Lifecycle, recovery, reactivation", to: "/automations" },
];
