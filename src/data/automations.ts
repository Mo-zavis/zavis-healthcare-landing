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
      "Instant WA confirmation when a booking is created — patients confirmed, no-shows start dropping",
      "24h and 12h before visit: reminder with one-tap reschedule link — every filled slot is revenue recovered",
      "Schedule change: auto-notify patient and update thread — no manual calls, no confusion",
    ],
  },
  {
    icon: PhoneMissed,
    title: "Missed-Call Recovery",
    color: "bg-[#1c1c1c]",
    items: [
      "Missed call opens a thread, sends template, captures preferred time — every unanswered call becomes a lead",
      "Auto callback task with SLA timer — no lead left behind, no revenue lost to silence",
    ],
  },
  {
    icon: HeartPulse,
    title: "Post-Visit",
    color: "bg-[#006828]/80",
    items: [
      "Outcome check, care instructions, review request — patients feel looked after beyond the appointment",
      "Procedure-specific follow-ups and medication reminders — better outcomes, more return visits",
    ],
  },
  {
    icon: RefreshCw,
    title: "After-Care & Reactivation",
    color: "bg-[#006828]/60",
    items: [
      "2 months after checkup: message, symptom check, offer slots — revenue from your existing patient base",
      "6 months recall for hygiene or follow-up package — patients that would have lapsed come back",
      "No-show next day: resend options, quick rebook — recover the revenue you almost lost",
    ],
  },
  {
    icon: Megaphone,
    title: "Campaigns & Personalization",
    color: "bg-[#1c1c1c]/80",
    items: [
      "Birthday greeting with health tip and optional offer — patients feel remembered, not marketed to",
      "Segment by service, doctor preference, branch, language — right message to the right audience",
      "Reactivate inactive patients with tailored packages — turn dormant records into booked appointments",
    ],
  },
];

export const useCases = [
  {
    title: "Cohort Broadcasts",
    desc: "Segment by service, branch, language; send approved WhatsApp templates; track booking conversions. Reactivate dormant patients — revenue waiting in your existing database.",
  },
  {
    title: "Website Widgets",
    desc: "Chat + booking widgets on your site. Patients book themselves, AI qualifies leads — self-service reduces coordinator time and captures after-hours revenue.",
  },
  {
    title: "Integrated Ops",
    desc: "Calls, chat, bookings, and patient history in one timeline. One team runs everything — no tool-switching, no context lost, lower headcount.",
  },
  {
    title: "Coordinator Bookings",
    desc: "Live EMR schedules inside Zavis. Create, reschedule, cancel with two-way writeback — zero double entry, fewer errors, faster patient confirmation.",
  },
  {
    title: "Attribution & Reporting",
    desc: "UTMs + call numbers stitched to bookings and revenue. Calculate CAC/ROAS per campaign — if you can't trace a booking back, you're spending blind.",
  },
];
