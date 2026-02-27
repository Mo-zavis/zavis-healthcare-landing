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
    desc: "Send approved template messages to segmented patient lists. Track delivery, read rates, and booking conversions — know exactly which campaigns drive revenue.",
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
    desc: "Proactive messages on your website. Greet visitors, offer assistance, promote services — convert browsing into bookings without waiting for patients to ask.",
    color: "bg-[#006828]/80",
  },
];

export const campaignFeatures = [
  {
    icon: Users,
    title: "Smart Segmentation",
    desc: "Segment patients by service history, doctor preference, branch, language, last visit date, and custom tags. Right message, right audience — better conversion, less spam.",
  },
  {
    icon: Target,
    title: "Template Management",
    desc: "Create, submit, and manage WhatsApp-approved templates directly in Zavis. Preview before sending, track approval status. One tool for all outreach — no separate campaign vendor.",
  },
  {
    icon: Shield,
    title: "Consent Controls",
    desc: "Marketing consent tracked on every profile. Automatic opt-out handling, quiet hours, and frequency caps. Protect patient relationships while staying compliant — no risk, no overhead.",
  },
  {
    icon: BarChart3,
    title: "Campaign ROI",
    desc: "Delivery rates, open rates, response rates, and booking conversions per campaign. If you can't trace a booking back to the campaign that drove it, you're spending blind.",
  },
  {
    icon: Zap,
    title: "Triggered Campaigns",
    desc: "Auto-send based on events: post-visit, no-show, birthday, anniversary, or custom triggers. Reactivate dormant patients automatically — revenue from your existing base, zero manual effort.",
  },
];

export const campaignUseCases = [
  { title: "Recall Campaigns", desc: "6-month hygiene, annual checkups, vaccination boosters — automated recall that fills your schedule with revenue already in your database" },
  { title: "Seasonal Promotions", desc: "Ramadan wellness packages, back-to-school physicals, flu shot drives — targeted outreach that drives bookings, not unsubscribes" },
  { title: "Reactivation", desc: "Patients who haven't visited in 6+ months get personalized re-engagement. You already have thousands of patients — when was the last time you reached out?" },
  { title: "New Service Launch", desc: "Announce new doctors, procedures, or branches to relevant patient segments. Right audience, right message — better conversion" },
  { title: "Birthday & Wellness", desc: "Automated birthday greetings with health tips. Patients feel remembered — and they book their next appointment" },
  { title: "Post-Visit Reviews", desc: "Request Google reviews from satisfied patients, timed perfectly after successful visits. More reviews, better reputation, more new patients" },
];
