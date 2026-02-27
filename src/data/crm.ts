import {
  Target,
  Tag,
  Route,
  BarChart3,
  DollarSign,
  FileText,
} from "lucide-react";

export const crmFeatures = [
  "Ads auto-ingestion: CTWA, TikTok, Meta, and Google lead forms flow in automatically — no lead left behind, no manual entry",
  "Attribution preserved: UTM, campaign, ad set, keyword, GCLID/FBCLID on every lead — know exactly what's driving bookings",
  "Auto-enrichment: source, intent, service line, doctor preference, branch, language — staff get context instantly",
  "Auto-segmentation: tags and labels applied from rules automatically — no manual categorization, fewer errors",
  "Auto-routing to the right coordinator, clinic, or department based on segmentation and SLAs — faster response, better conversion",
  "AI assistance: Smart Summaries, Drafted Replies, Answer Suggestions — staff respond faster without adding headcount",
  "Funnel-to-revenue analytics from lead to conversation to booking to revenue — stop spending blind on campaigns",
  "Role-based access and audit trail — compliance built in, not bolted on",
];

export const patient360Features = [
  {
    icon: Target,
    title: "No Lead Goes Missing",
    desc: "WhatsApp, Instagram, Facebook, LinkedIn, Snapchat, web chat, calls, lead forms — all auto-captured with full attribution. Every ad dollar tracked to a patient.",
  },
  {
    icon: Tag,
    title: "Enriched Before Staff Touch It",
    desc: "Source, intent, service line, doctor preference, branch, language — auto-enriched. Tags and labels applied from rules. Your team starts with context, not questions.",
  },
  {
    icon: Route,
    title: "Right Person, Right Away",
    desc: "Auto-route to the right coordinator, clinic, or department based on segmentation and SLAs. Faster first response, better conversion, less manual triage.",
  },
  {
    icon: BarChart3,
    title: "Lifecycle Tracked Automatically",
    desc: "New \u2192 Engaged \u2192 Qualified \u2192 Booked \u2192 Visited \u2192 Follow-up \u2192 Reactivation. Auto-tracked by triggers — no manual status updates, no spreadsheets.",
  },
  {
    icon: FileText,
    title: "One Timeline, One Truth",
    desc: "Chat + calls + bookings + invoices + tasks on one record. Staff see full patient history instantly — patients never repeat themselves, issues resolve faster.",
  },
  {
    icon: DollarSign,
    title: "Ad Spend to Revenue, End to End",
    desc: "Analytics from lead \u2192 conversation \u2192 booking \u2192 revenue by source, doctor, service, campaign. Know your true CAC and ROAS — stop guessing, start optimizing.",
  },
];

export const revenueFeatures = [
  "Revenue summary: gross revenue, net revenue, discounts, refunds — see the full picture",
  "Collections: collected vs pending, outstanding receivables, ageing buckets — reduce payment leakage",
  "Revenue breakdowns: by doctor, department, branch, service category, procedure — know what's profitable",
  "Source attribution: WhatsApp, calls, web chat, lead forms, campaigns, walk-ins — every dirham traced to its origin",
  "Payment mix: card, cash, Stripe, Tabby, bank transfer, wallet — understand patient payment preferences",
  "Filters: this month / this year / custom range, plus clinic/branch/doctor/service — slice data any way you need",
  "Exports & reporting: downloadable reports for finance and management reviews — no manual data pulling",
];
