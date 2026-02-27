import {
  Webhook,
  LayoutDashboard,
  Bot,
  MessageSquare,
  Languages,
  Video,
  Stethoscope,
  Megaphone,
  CreditCard,
  Smartphone,
} from "lucide-react";

export const integrationCategories = [
  {
    title: "Communication Channels",
    desc: "Connect every patient touchpoint into one inbox — no duplicate staffing, no leads lost between tools",
    items: [
      { name: "WhatsApp Business API", desc: "Official API integration with template management" },
      { name: "Instagram DMs", desc: "Direct messages from your business profile" },
      { name: "Facebook Messenger", desc: "Page messages with full conversation history" },
      { name: "LinkedIn Messages", desc: "Professional network patient communication" },
      { name: "Snapchat", desc: "Snap-based patient outreach" },
      { name: "TikTok Lead Forms", desc: "Capture leads from TikTok campaigns" },
      { name: "SMS (Twilio)", desc: "Two-way SMS with template support" },
      { name: "Email", desc: "Email conversations in the same timeline" },
      { name: "Website Live Chat", desc: "Embedded chat widget for your site" },
    ],
  },
  {
    title: "Healthcare Systems",
    desc: "Two-way sync eliminates double entry, reduces errors, and gives you one source of truth",
    items: [
      { name: "EMR / PMS Integration", desc: "Live schedules, booking writeback, MRN matching — zero double entry" },
      { name: "Lab & Imaging Systems", desc: "Order tracking and result notifications — patients informed automatically" },
      { name: "Billing & Invoicing", desc: "Payment link generation and revenue tracking — every dirham attributed" },
      { name: "Pharmacy Systems", desc: "Prescription notifications and refill reminders — better adherence, more visits" },
    ],
  },
  {
    title: "Ad & Marketing Platforms",
    desc: "Full attribution from click to revenue — stop spending blind, know exactly what drives bookings",
    items: [
      { name: "Google Ads", desc: "Lead forms, GCLID tracking, conversion events" },
      { name: "Meta Ads (Facebook & Instagram)", desc: "Lead forms, FBCLID, Click-to-WhatsApp (CTWA)" },
      { name: "LinkedIn Ads", desc: "Lead form auto-ingestion" },
      { name: "Snapchat Ads", desc: "Lead form capture with attribution" },
      { name: "TikTok Ads", desc: "Lead form integration and tracking" },
    ],
  },
];

export const nativeIntegrations = [
  {
    icon: Webhook,
    title: "Webhooks",
    desc: "Real-time event notifications to your systems. Subscribe to conversation, contact, and booking events — no middleware needed, lower integration cost.",
  },
  {
    icon: LayoutDashboard,
    title: "Dashboard Apps",
    desc: "Embed custom applications that display patient information, orders, or payment history directly in Zavis. One screen for everything — no tab-switching.",
  },
  {
    icon: Bot,
    title: "OpenAI",
    desc: "Power reply suggestions, message rephrasing, smart summaries, and label classification. Staff respond faster and more accurately — better experience, less effort.",
  },
  {
    icon: MessageSquare,
    title: "Dialogflow",
    desc: "Build custom chatbot flows and integrate them into your Zavis inbox. Structured conversation handling for complex workflows — less manual triage.",
  },
  {
    icon: Languages,
    title: "Google Translate",
    desc: "Real-time message translation. Agents respond in their language, patients receive in theirs. Every patient communicates comfortably — no language barriers.",
  },
  {
    icon: Video,
    title: "Dyte Video",
    desc: "Start video and voice calls directly from Zavis conversations. Telehealth appointments without leaving the platform — fewer no-shows, more flexible care.",
  },
];

export const integrationHighlights = [
  {
    icon: Stethoscope,
    title: "EMR Writeback",
    desc: "Every booking, cancellation, and reschedule syncs bidirectionally with your EMR in real time. Zero double entry — fewer errors, less admin time, one source of truth.",
  },
  {
    icon: Megaphone,
    title: "Ad Attribution",
    desc: "UTM, campaign, ad set, keyword, GCLID/FBCLID preserved from click through to revenue. If you can't trace a booking to a campaign, you're spending blind.",
  },
  {
    icon: CreditCard,
    title: "Payment Systems",
    desc: "Generate and track payment links. Revenue attributed to source, campaign, and service. Fewer unpaid invoices, faster collection — revenue recovered automatically.",
  },
  {
    icon: Smartphone,
    title: "API-First Platform",
    desc: "RESTful API for custom integrations. Build workflows that connect Zavis to any system — no middleware vendors, no consultants, lower total cost.",
  },
];
