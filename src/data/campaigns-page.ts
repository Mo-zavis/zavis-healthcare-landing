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
    desc: "Send approved template messages to segmented patient lists. Track delivery, read rates, and booking conversions. Know exactly which campaigns drive revenue.",
    color: "bg-[#006828]",
  },
  {
    icon: Smartphone,
    title: "SMS Campaigns",
    desc: "Reach patients who prefer text. Appointment reminders, recall notices, and promotional offers via SMS with full tracking. Every message traced to its outcome.",
    color: "bg-[#1c1c1c]",
  },
  {
    icon: Send,
    title: "Live Chat Campaigns",
    desc: "Proactive messages on your website. Greet visitors, offer assistance, and promote services. Convert browsing into bookings without waiting for patients to ask.",
    color: "bg-[#006828]/80",
  },
];

export const campaignFeatures = [
  {
    icon: Users,
    title: "Smart Segmentation",
    desc: "Segment patients by service history, doctor preference, branch, language, last visit date, and custom tags. Right message, right audience. Better conversion, less spam.",
  },
  {
    icon: Target,
    title: "Template Management",
    desc: "Create, submit, and manage WhatsApp-approved templates directly in Zavis. Preview before sending and track approval status. All outreach managed in one place.",
  },
  {
    icon: Shield,
    title: "Consent Controls",
    desc: "Marketing consent tracked on every profile. Automatic opt-out handling, quiet hours, and frequency caps. Protect patient relationships while staying compliant with zero overhead.",
  },
  {
    icon: BarChart3,
    title: "Campaign ROI",
    desc: "Delivery rates, open rates, response rates, and booking conversions per campaign. Full attribution from campaign send to collected revenue, so every marketing dollar is accounted for.",
  },
  {
    icon: Zap,
    title: "Triggered Campaigns",
    desc: "Auto-send based on events: post-visit, no-show, birthday, anniversary, or custom triggers. Reactivate dormant patients automatically. Revenue from your existing base with zero manual effort.",
  },
];

export const campaignUseCases = [
  { title: "Recall Campaigns", desc: "6-month hygiene, annual checkups, and vaccination boosters. Automated recall fills your schedule with revenue already in your database." },
  { title: "Seasonal Promotions", desc: "Ramadan wellness packages, back-to-school physicals, and flu shot drives. Targeted outreach that drives bookings to the right patient segments." },
  { title: "Reactivation", desc: "Patients who have not visited in 6+ months get personalized re-engagement. Unlock revenue from the thousands of patients already in your database." },
  { title: "New Service Launch", desc: "Announce new doctors, procedures, or branches to relevant patient segments. Right audience, right message, better conversion." },
  { title: "Birthday & Wellness", desc: "Automated birthday greetings with health tips. Patients feel remembered, building loyalty that drives their next appointment." },
  { title: "Post-Visit Reviews", desc: "Request Google reviews from satisfied patients, timed perfectly after successful visits. More reviews, better reputation, more new patients." },
];
