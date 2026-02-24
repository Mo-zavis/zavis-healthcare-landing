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
    desc: "Connect every patient touchpoint into one unified inbox",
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
    desc: "Two-way sync with your clinical and operational systems",
    items: [
      { name: "EMR / PMS Integration", desc: "Live schedules, booking writeback, MRN matching" },
      { name: "Lab & Imaging Systems", desc: "Order tracking and result notifications" },
      { name: "Billing & Invoicing", desc: "Payment link generation and revenue tracking" },
      { name: "Pharmacy Systems", desc: "Prescription notifications and refill reminders" },
    ],
  },
  {
    title: "Ad & Marketing Platforms",
    desc: "Full attribution from click to revenue",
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
    desc: "Real-time event notifications to your systems. Subscribe to conversation, contact, and booking events.",
  },
  {
    icon: LayoutDashboard,
    title: "Dashboard Apps",
    desc: "Embed custom applications that display patient information, orders, or payment history directly in Zavis.",
  },
  {
    icon: Bot,
    title: "OpenAI",
    desc: "Power reply suggestions, message rephrasing, smart summaries, spell-checking, and label classification.",
  },
  {
    icon: MessageSquare,
    title: "Dialogflow",
    desc: "Build custom chatbot flows and integrate them into your Zavis inbox for structured conversation handling.",
  },
  {
    icon: Languages,
    title: "Google Translate",
    desc: "Real-time message translation. Agents respond in their language and patients receive messages in theirs.",
  },
  {
    icon: Video,
    title: "Dyte Video",
    desc: "Start video and voice calls directly from Zavis conversations. Telehealth appointments without leaving the platform.",
  },
];

export const integrationHighlights = [
  {
    icon: Stethoscope,
    title: "EMR Writeback",
    desc: "Every booking, cancellation, and reschedule syncs bidirectionally with your EMR in real time.",
  },
  {
    icon: Megaphone,
    title: "Ad Attribution",
    desc: "UTM, campaign, ad set, keyword, GCLID/FBCLID preserved from click through to revenue.",
  },
  {
    icon: CreditCard,
    title: "Payment Systems",
    desc: "Generate and track payment links. Revenue attributed to source, campaign, and service.",
  },
  {
    icon: Smartphone,
    title: "API-First Platform",
    desc: "RESTful API for custom integrations. Build workflows that connect Zavis to any system.",
  },
];
