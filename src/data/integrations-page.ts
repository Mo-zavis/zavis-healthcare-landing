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
    desc: "Connect every patient touchpoint into one inbox. Unified routing ensures no duplicate staffing and no leads lost between disconnected tools.",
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
    desc: "Two-way EMR sync eliminates double entry, reduces errors, and gives your team one source of truth for every patient interaction.",
    items: [
      { name: "EMR / PMS Integration", desc: "Live schedules, booking writeback, and MRN matching with zero double entry" },
      { name: "Lab & Imaging Systems", desc: "Order tracking and result notifications that inform patients automatically" },
      { name: "Billing & Invoicing", desc: "Payment link generation and revenue tracking with every dirham attributed to its source" },
      { name: "Pharmacy Systems", desc: "Prescription notifications and refill reminders that drive better adherence and more visits" },
    ],
  },
  {
    title: "Ad & Marketing Platforms",
    desc: "Full attribution from click to revenue. Trace every booking back to its campaign, keyword, and channel so you know exactly what drives results.",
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
    desc: "Real-time event notifications to your systems. Subscribe to conversation, contact, and booking events with no middleware needed, lowering integration cost.",
  },
  {
    icon: LayoutDashboard,
    title: "Dashboard Apps",
    desc: "Embed custom applications that display patient information, orders, or payment history directly in Zavis. One screen for everything eliminates tab-switching and context loss.",
  },
  {
    icon: Bot,
    title: "OpenAI",
    desc: "Power reply suggestions, message rephrasing, smart summaries, and label classification. Staff respond faster and more accurately, improving patient experience with less effort.",
  },
  {
    icon: MessageSquare,
    title: "Dialogflow",
    desc: "Build custom chatbot flows and integrate them into your Zavis inbox. Structured conversation handling for complex workflows reduces manual triage and speeds up resolution.",
  },
  {
    icon: Languages,
    title: "Google Translate",
    desc: "Real-time message translation lets agents respond in their language while patients receive messages in theirs. Every patient communicates comfortably with no language barriers.",
  },
  {
    icon: Video,
    title: "Dyte Video",
    desc: "Start video and voice calls directly from Zavis conversations. In-platform telehealth appointments reduce no-shows and offer more flexible care delivery.",
  },
];

export const integrationHighlights = [
  {
    icon: Stethoscope,
    title: "EMR Writeback",
    desc: "Every booking, cancellation, and reschedule syncs bidirectionally with your EMR in real time. Zero double entry means fewer errors, less admin time, and one source of truth.",
  },
  {
    icon: Megaphone,
    title: "Ad Attribution",
    desc: "UTM, campaign, ad set, keyword, GCLID, and FBCLID preserved from click through to revenue. Full attribution from ad spend to collected payment ensures every marketing dirham is accountable.",
  },
  {
    icon: CreditCard,
    title: "Payment Systems",
    desc: "Generate and track payment links with revenue attributed to source, campaign, and service. Automated reminders reduce unpaid invoices and accelerate collection cycles.",
  },
  {
    icon: Smartphone,
    title: "API-First Platform",
    desc: "RESTful API for custom integrations. Build workflows that connect Zavis to any system directly, with no middleware vendors or consultants needed, keeping total integration cost low.",
  },
];
