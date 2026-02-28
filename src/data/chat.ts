import {
  MessageSquare,
  Users,
  Globe,
  Zap,
  Smartphone,
  Instagram,
  Facebook,
  Linkedin,
  MessageCircle,
} from "lucide-react";

export const channels = [
  { name: "WhatsApp", icon: Smartphone, color: "#25D366" },
  { name: "Instagram", icon: Instagram, color: "#E4405F" },
  { name: "Facebook", icon: Facebook, color: "#1877F2" },
  { name: "LinkedIn", icon: Linkedin, color: "#0A66C2" },
  { name: "Snapchat", icon: MessageCircle, color: "#FFFC00" },
  { name: "TikTok", icon: MessageCircle, color: "#010101" },
  { name: "Web Chat", icon: Globe, color: "#006828" },
  { name: "Website Widget", icon: Globe, color: "#006828" },
];

export const chatFeatures = [
  {
    icon: MessageSquare,
    title: "Unified Patient Conversations Across All Channels",
    description:
      "One conversation per patient across every channel. Full context travels between departments so patients never repeat themselves. Your team sees one timeline, responds faster, and converts more inquiries into booked appointments.",
  },
  {
    icon: Users,
    title: "Multi-Branch, Multi-Number Patient Communication",
    description:
      "A single view handles multi-branch, multi-number support. One team manages WhatsApp, Instagram, calls, and web chat from one screen. Lower headcount costs while maintaining faster response times across every touchpoint.",
  },
  {
    icon: Globe,
    title: "Full Ad Attribution from Click to Revenue",
    description:
      "Google Ads and Meta lead forms auto-ingest with full attribution. UTM, campaign, keyword, and GCLID/FBCLID are stamped on every lead. Your team sees exactly which campaigns drive bookings and can optimize spend with real data.",
  },
  {
    icon: Zap,
    title: "AI-Assisted Responses with Smart Summaries",
    description:
      "Smart summaries condense long conversations into quick briefs. Drafted replies and answer suggestions cut response time dramatically. Patients get faster, more accurate answers without requiring additional headcount.",
  },
];

export const chatHighlights = [
  "One inbox consolidates five separate tools, reducing software spend and vendor contracts",
  "Every ad lead is auto-captured with full campaign attribution for clear ROI visibility",
  "One team handles all touchpoints from a single screen, reducing duplicate staffing costs",
  "Full patient history in one timeline means patients never repeat themselves",
  "Smart summaries and drafted replies help staff respond faster without adding headcount",
  "Every inquiry is tracked and followed up, so no conversation goes unanswered",
];
