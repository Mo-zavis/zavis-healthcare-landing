import {
  Target,
  Tag,
  Route,
  BarChart3,
  DollarSign,
  FileText,
} from "lucide-react";

export const crmFeatures = [
  "Ads auto-ingestion: CTWA, TikTok, Meta, and Google lead forms flow in automatically",
  "Attribution preserved: UTM, campaign, ad set, keyword, GCLID/FBCLID on every lead",
  "Auto-enrichment: source, intent, service line, doctor preference, branch, language",
  "Auto-segmentation: tags and labels applied from rules automatically",
  "Auto-routing to the right coordinator, clinic, or department based on segmentation and SLAs",
  "AI assistance: Smart Summaries, Drafted Replies, Answer Suggestions, Team Efficiency Boost",
  "Funnel-to-revenue analytics from lead to conversation to booking to revenue",
  "Role-based access and audit trail for compliance",
];

export const patient360Features = [
  {
    icon: Target,
    title: "Automatic Lead Capture",
    desc: "WhatsApp, Instagram, Facebook, LinkedIn, Snapchat, web chat, calls, lead forms — all auto-captured.",
  },
  {
    icon: Tag,
    title: "Auto-Enrichment & Segmentation",
    desc: "Source, intent, service line, doctor preference, branch, language. Tags and labels from rules automatically.",
  },
  {
    icon: Route,
    title: "Auto-Routing",
    desc: "Assign to the right coordinator, clinic, or department based on segmentation and SLAs.",
  },
  {
    icon: BarChart3,
    title: "CRM Stages",
    desc: "New \u2192 Engaged \u2192 Qualified \u2192 Booked \u2192 Visited \u2192 Follow-up \u2192 Reactivation. Auto-tracked by triggers.",
  },
  {
    icon: FileText,
    title: "One Timeline",
    desc: "Chat + calls + bookings + invoices + tasks on one record. Full patient history at a glance.",
  },
  {
    icon: DollarSign,
    title: "Funnel-to-Revenue",
    desc: "Analytics from lead \u2192 conversation \u2192 booking \u2192 revenue by source, doctor, service, campaign.",
  },
];

export const revenueFeatures = [
  "Revenue summary: gross revenue, net revenue, discounts, refunds",
  "Collections: collected vs pending, outstanding receivables, ageing buckets",
  "Revenue breakdowns: by doctor, department, branch, service category, procedure",
  "Source attribution: WhatsApp, calls, web chat, lead forms, campaigns, walk-ins",
  "Payment mix: card, cash, Stripe, Tabby, bank transfer, wallet",
  "Filters: this month / this year / custom range, plus clinic/branch/doctor/service",
  "Exports & reporting: downloadable reports for finance and management reviews",
];
