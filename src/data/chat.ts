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
    title: "No Lead Left Behind",
    description:
      "One conversation per patient across every channel. No context lost between departments, no leads falling through cracks. Patients never repeat themselves — your team never misses a revenue opportunity.",
  },
  {
    icon: Users,
    title: "One Team, All Channels",
    description:
      "Multi-branch, multi-number support in a single view. No duplicate staffing per channel — one team handles WhatsApp, Instagram, calls, and web chat from one screen. Lower headcount, faster response.",
  },
  {
    icon: Globe,
    title: "Every Ad Dollar Tracked",
    description:
      "Google Ads and Meta lead forms auto-ingest with full attribution. UTM, campaign, keyword, and GCLID/FBCLID stamped on every lead. Know exactly which campaigns drive bookings — stop spending blind.",
  },
  {
    icon: Zap,
    title: "Staff Respond Faster, Patients Feel Heard",
    description:
      "Smart summaries condense long conversations into quick briefs. Drafted replies and answer suggestions cut response time dramatically — patients get faster, more accurate answers without adding headcount.",
  },
];

export const chatHighlights = [
  "One inbox replaces five separate tools — lower software spend, fewer vendor contracts",
  "Every ad lead auto-captured with full campaign attribution — stop spending blind",
  "No duplicate staffing per channel — one team, all touchpoints, lower headcount",
  "Patients never repeat themselves — full history in one timeline, better experience",
  "Smart summaries and drafted replies — respond faster without adding staff",
  "Every missed lead is recovered — no conversation goes unanswered, no revenue lost",
];
