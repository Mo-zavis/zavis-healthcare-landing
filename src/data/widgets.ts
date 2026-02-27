import {
  CalendarCheck,
  MessageCircle,
  Stethoscope,
  MapPin,
  Clock,
  RefreshCw,
  Bot,
  ArrowRightLeft,
  Sparkles,
  MessageSquare,
} from "lucide-react";

export const bookingWidgetFeatures = [
  {
    icon: Stethoscope,
    title: "Live EMR Schedules",
    desc: "Real-time doctor availability pulled directly from your EMR. No stale data, no double bookings — patients book themselves, coordinators handle exceptions.",
  },
  {
    icon: MapPin,
    title: "Multi-Filter Selection",
    desc: "Patients pick doctor, department, branch, and service — all from your live EMR data. Self-service that actually works, reducing coordinator phone time.",
  },
  {
    icon: Clock,
    title: "Real-Time Actions",
    desc: "Confirm, reschedule, and cancel appointments in real time with full EMR writeback. One source of truth, zero double entry — fewer errors, less admin time.",
  },
  {
    icon: RefreshCw,
    title: "WhatsApp Confirmations",
    desc: "Booking confirmations and reminders sent automatically via WhatsApp. Patients confirmed in the channel they use daily — fewer no-shows, more filled slots.",
  },
];

export const chatWidgetFeatures = [
  {
    icon: Bot,
    title: "AI-Powered Responses",
    desc: "AI Agent answers questions, qualifies patient intent, and proposes available slots instantly. 24/7 lead capture — website visitors convert even outside business hours.",
  },
  {
    icon: CalendarCheck,
    title: "One-Tap Booking",
    desc: "Patient confirms an appointment in one tap. Zavis writes back to your EMR automatically. No phone calls, no forms — every friction point removed, more bookings completed.",
  },
  {
    icon: ArrowRightLeft,
    title: "Instant Human Handoff",
    desc: "Complex cases escalate to your team in under 10 seconds with full conversation context preserved. When it matters, a real person steps in — already knowing the story.",
  },
  {
    icon: MessageSquare,
    title: "Continue on WhatsApp",
    desc: "Move the conversation to WhatsApp for ongoing communication and reminders. Meet patients on the channel they use daily — better engagement, better experience.",
  },
];

export const widgetBenefits = [
  {
    icon: Sparkles,
    title: "Self-Service That Saves You Money",
    desc: "Patients book without calling your front desk. Fewer phone calls to handle, fewer coordinators needed — self-service reduces operational cost while improving patient experience.",
  },
  {
    icon: MessageCircle,
    title: "Revenue That Never Sleeps",
    desc: "AI-powered widgets work around the clock. Capture leads and book appointments at 2 AM on a Friday — revenue your competitors miss because their website can't convert after hours.",
  },
];
