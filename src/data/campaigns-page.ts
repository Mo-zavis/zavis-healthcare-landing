import {
  MessageCircle,
  Smartphone,
  Send,
  Users,
  Target,
  BarChart3,
  Shield,
  Zap,
} from "lucide-react";

export const campaignChannels = [
  {
    icon: MessageCircle,
    title: "WhatsApp Campaigns",
    desc: "Send approved template messages to segmented patient lists. Track delivery, read rates, and booking conversions from every broadcast.",
    color: "bg-[#006828]",
  },
  {
    icon: Smartphone,
    title: "SMS Campaigns",
    desc: "Reach patients who prefer text. Appointment reminders, recall notices, and promotional offers via SMS with full tracking.",
    color: "bg-[#1c1c1c]",
  },
  {
    icon: Send,
    title: "Live Chat Campaigns",
    desc: "Proactive messages on your website. Greet visitors, offer assistance, promote services, and convert browsing into bookings.",
    color: "bg-[#006828]/80",
  },
];

export const campaignFeatures = [
  {
    icon: Users,
    title: "Smart Segmentation",
    desc: "Segment patients by service history, doctor preference, branch, language, last visit date, and custom tags. Reach the right audience every time.",
  },
  {
    icon: Target,
    title: "Template Management",
    desc: "Create, submit, and manage WhatsApp-approved templates directly in Zavis. Preview before sending, track approval status.",
  },
  {
    icon: Shield,
    title: "Consent Controls",
    desc: "Marketing consent tracked on every profile. Automatic opt-out handling, quiet hours, and frequency caps to protect patient relationships.",
  },
  {
    icon: BarChart3,
    title: "Campaign Analytics",
    desc: "Delivery rates, open rates, response rates, and booking conversions. Track ROI per campaign and optimize future sends.",
  },
  {
    icon: Zap,
    title: "Triggered Campaigns",
    desc: "Auto-send based on events: post-visit, no-show, birthday, anniversary, or custom triggers from your EMR data.",
  },
];

export const campaignUseCases = [
  { title: "Recall Campaigns", desc: "6-month hygiene, annual checkups, vaccination boosters — automated recall that fills your schedule" },
  { title: "Seasonal Promotions", desc: "Ramadan wellness packages, back-to-school physicals, flu shot drives with targeted outreach" },
  { title: "Reactivation", desc: "Patients who haven't visited in 6+ months get personalized re-engagement with relevant offers" },
  { title: "New Service Launch", desc: "Announce new doctors, procedures, or branches to relevant patient segments" },
  { title: "Birthday & Wellness", desc: "Automated birthday greetings with health tips and optional promotional offers" },
  { title: "Post-Visit Reviews", desc: "Request Google reviews from satisfied patients, timed perfectly after successful visits" },
];
