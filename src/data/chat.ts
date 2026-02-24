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
    title: "One Conversation Per Patient",
    description:
      "Unified patient thread across channels with full history and attachments. No matter where the patient reaches out, everything lives in one place.",
  },
  {
    icon: Users,
    title: "Multi-Branch, Multi-Number",
    description:
      "Support multiple numbers and branches in a single view. Clear ownership and queues so the right team member responds from the right channel.",
  },
  {
    icon: Globe,
    title: "Auto-Ingest From Ads",
    description:
      "Google Ads and Meta lead forms auto-ingest with source attribution intact. Every thread is stamped with UTM, campaign, and keyword data.",
  },
  {
    icon: Zap,
    title: "AI-Powered Assistance",
    description:
      "Smart summaries condense long patient conversations into quick, actionable briefs. Drafted replies and answer suggestions reduce response time dramatically.",
  },
];

export const chatHighlights = [
  "One conversation per patient, across every channel",
  "Google Ads and Meta lead forms auto-ingest with source attribution",
  "Multi-number, multi-branch support in a single view",
  "Unified patient thread with full history and attachments",
  "Clear ownership and queues for team routing",
  "AI summaries, drafted replies, and answer suggestions",
];
