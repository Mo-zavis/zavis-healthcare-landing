import {
  CalendarCheck,
  PhoneMissed,
  HeartPulse,
  RefreshCw,
  Megaphone,
} from "lucide-react";

export const automationCategories = [
  {
    icon: CalendarCheck,
    title: "Booking Lifecycle",
    color: "bg-[#006828]",
    items: [
      "Instant WA confirmation when a booking is created",
      "24 hours and 12 hours before visit: reminder with reschedule link",
      "Schedule change: auto-notify patient and update thread",
    ],
  },
  {
    icon: PhoneMissed,
    title: "Missed-Call Recovery",
    color: "bg-[#1c1c1c]",
    items: [
      "Missed call opens a thread, sends template, captures preferred time",
      "Auto callback task with SLA timer",
    ],
  },
  {
    icon: HeartPulse,
    title: "Post-Visit",
    color: "bg-[#006828]/80",
    items: [
      "Outcome check, care instructions, review request",
      "Procedure-specific follow-ups and medication reminders",
    ],
  },
  {
    icon: RefreshCw,
    title: "After-Care & Reactivation",
    color: "bg-[#006828]/60",
    items: [
      "2 months after checkup: message, symptom check, offer slots",
      "6 months recall for hygiene or follow-up package",
      "No-show next day: resend options, quick rebook",
    ],
  },
  {
    icon: Megaphone,
    title: "Campaigns & Personalization",
    color: "bg-[#1c1c1c]/80",
    items: [
      "Birthday greeting with health tip and optional offer",
      "Segment by service, doctor preference, branch, language",
      "Reactivate inactive patients with tailored packages",
    ],
  },
];

export const useCases = [
  {
    title: "Cohort Broadcasts",
    desc: "Segment by service, branch, language; send approved WhatsApp templates; track results.",
  },
  {
    title: "Website Widgets",
    desc: "Chat + booking widgets on your site; every event flows into Zavis with clean attribution.",
  },
  {
    title: "Integrated Ops",
    desc: "Calls, chat, bookings, and patient history in one timeline \u2014 run by your team + AI Agents.",
  },
  {
    title: "Coordinator Bookings",
    desc: "Live EMR schedules inside Zavis; create, reschedule, cancel with confirmations.",
  },
  {
    title: "Attribution & Reporting",
    desc: "UTMs + call numbers stitched to bookings and revenue to calculate CAC/ROAS.",
  },
];
