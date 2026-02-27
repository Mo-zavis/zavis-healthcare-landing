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
    title: "Stop losing patients between channels",
    subtitle: "One inbox. Every conversation. No context lost.",
    image: "/assets/shared-omnichannel-inbox.png",
    imageAlt: "Omnichannel patient inbox",
    features: [
      { heading: "One Inbox Replaces Five Tools", text: "WhatsApp, Instagram, Facebook, LinkedIn, Snapchat, TikTok, web chat — all in a single patient timeline. No duplicate staffing per channel, no leads falling through cracks." },
      { heading: "Every Ad Lead Auto-Captured", text: "Google Ads and Meta lead forms auto-ingest with full attribution — UTM, campaign, keyword, GCLID/FBCLID. Know exactly which campaigns drive bookings and revenue." },
    ],
  },
  {
    title: "Every empty slot is lost revenue. Fill them faster.",
    subtitle: "From inquiry to booked appointment in seconds — not days.",
    image: "/assets/shared-patient-booking.png",
    imageAlt: "Patient appointment booking",
    features: [
      { heading: "Coordinator-Led Booking", text: "Filter live EMR slots by doctor, department, service, branch. Confirm with MRN and visit ID. WhatsApp confirmation sent automatically — no double entry, no errors." },
      { heading: "AI-Led Booking", text: "AI agent qualifies intent, offers best slots, and books directly into your EMR. Patients confirm in one tap. Reminders follow automatically — fewer no-shows, more filled chairs." },
    ],
  },
  {
    title: "Your team spends hours on routine queries. AI does it in zero.",
    subtitle: "60–90% of routine operations handled without staff involvement.",
    image: "/assets/ai-agents-hero.png",
    imageAlt: "AI agents handling patient operations",
    features: [
      { heading: "Chat AI Agent", text: "Responds instantly on WhatsApp, Instagram, and web — 24/7, in the patient's language. Qualifies intent, books via EMR, handles reminders and no-show recapture. Leads that would go cold get booked in minutes." },
      { heading: "Voice AI Agent", text: "Screen pop with patient context, real-time transcript, bilingual handling, live booking in EMR. Every call logged and followed up — no missed-call revenue left on the table." },
    ],
  },
  {
    title: "You have thousands of patients. When did you last re-engage them?",
    subtitle: "Reactivation, recall, and targeted campaigns that drive revenue.",
    image: "/assets/campaigns-hero.png",
    imageAlt: "Campaign management dashboard",
    features: [
      { heading: "Reactivation That Pays", text: "6-month recall, inactive patient outreach, seasonal promotions — all automated through WhatsApp. Revenue from your existing patient base, without lifting a finger." },
      { heading: "Full Campaign Attribution", text: "Delivery rates, open rates, response rates, and booking conversions tracked per campaign. Know your ROI before you spend the next dirham." },
    ],
  },
  {
    title: "One platform replaces your inbox, call center, CRM, and chatbot vendor",
    subtitle: "No middleware, no consultants. One contract, a fraction of the cost.",
    image: "/assets/integrations-hero.png",
    imageAlt: "Integrations and data connections",
    features: [
      { heading: "EMR Two-Way Writeback", text: "Bookings, cancellations, and patient data sync bidirectionally in real time. Eliminate double entry — fewer errors, less admin time, one source of truth." },
      { heading: "Ad-to-Revenue Attribution", text: "Google Ads, Meta, LinkedIn lead forms auto-ingest with UTM, campaign, and keyword data. Full funnel from click → lead → booking → revenue. Stop spending blind." },
    ],
  },
];

export const platformPillars = [
  { icon: MessageSquare, title: "Omnichannel Inbox", desc: "One team, all channels — no leads lost", to: "/chat" },
  { icon: Phone, title: "Cloud Voice", desc: "Reduce call center load, recover missed calls", to: "/voice" },
  { icon: Bot, title: "AI Agents", desc: "60–90% handled without staff involvement", to: "/ai-agents" },
  { icon: Calendar, title: "Bookings", desc: "Fewer empty slots, zero double entry", to: "/bookings" },
  { icon: BarChart3, title: "Analytics", desc: "Ads-to-revenue, spot leaks fast", to: "/analytics" },
  { icon: Zap, title: "Automations", desc: "Zero manual effort on routine tasks", to: "/automations" },
];
