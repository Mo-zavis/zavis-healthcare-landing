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
      "Instant WhatsApp confirmation when a booking is created. Patients are confirmed immediately, and no-shows start dropping.",
      "24h and 12h before visit: reminder with one-tap reschedule link. Every filled slot is revenue recovered.",
      "Schedule change: auto-notify patient and update thread. No manual calls, no confusion for staff or patients.",
    ],
  },
  {
    icon: PhoneMissed,
    title: "Missed-Call Recovery",
    color: "bg-[#1c1c1c]",
    items: [
      "Missed call opens a thread, sends a template, and captures preferred time. Every unanswered call becomes a lead.",
      "Auto callback task with SLA timer. Every lead is followed up on time, and revenue is recovered from silence.",
    ],
  },
  {
    icon: HeartPulse,
    title: "Post-Visit",
    color: "bg-[#006828]/80",
    items: [
      "Outcome check, care instructions, and review request. Patients feel looked after beyond the appointment.",
      "Procedure-specific follow-ups and medication reminders. Better outcomes lead to more return visits and higher satisfaction.",
    ],
  },
  {
    icon: RefreshCw,
    title: "After-Care & Reactivation",
    color: "bg-[#006828]/60",
    items: [
      "2 months after checkup: message, symptom check, and offer slots. Increase revenue from your existing patient base.",
      "6-month recall for hygiene or follow-up package. Patients who would have lapsed return for their next appointment.",
      "No-show next day: resend options and quick rebook link. Recover revenue by making rebooking effortless.",
    ],
  },
  {
    icon: Megaphone,
    title: "Campaigns & Personalization",
    color: "bg-[#1c1c1c]/80",
    items: [
      "Birthday greeting with health tip and optional offer. Patients feel remembered, building loyalty and driving rebookings.",
      "Segment by service, doctor preference, branch, and language. Right message to the right audience, every time.",
      "Reactivate inactive patients with tailored packages. Turn dormant records into booked appointments and recovered revenue.",
    ],
  },
];

export const useCases = [
  {
    title: "Cohort Broadcasts",
    desc: "Segment by service, branch, and language; send approved WhatsApp templates; track booking conversions. Reactivate dormant patients and unlock revenue already in your database.",
  },
  {
    title: "Website Widgets",
    desc: "Chat and booking widgets on your site. Patients book themselves while AI qualifies leads. Self-service reduces coordinator time and captures after-hours revenue.",
  },
  {
    title: "Integrated Ops",
    desc: "Calls, chat, bookings, and patient history in one timeline. One team runs everything with full context. Faster resolution, fewer handoffs, and lower operational overhead.",
  },
  {
    title: "Coordinator Bookings",
    desc: "Live EMR schedules inside Zavis. Create, reschedule, and cancel with two-way writeback. Zero double entry, fewer errors, and faster patient confirmation.",
  },
  {
    title: "Attribution & Reporting",
    desc: "UTMs and call numbers stitched to bookings and revenue. Calculate CAC and ROAS per campaign with complete attribution from first click to collected payment.",
  },
];
