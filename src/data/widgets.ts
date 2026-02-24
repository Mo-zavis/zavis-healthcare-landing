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
    desc: "Real-time doctor availability pulled directly from your EMR. No stale data, no double bookings.",
  },
  {
    icon: MapPin,
    title: "Multi-Filter Selection",
    desc: "Patients pick doctor, department, branch, and service — all from your live EMR data.",
  },
  {
    icon: Clock,
    title: "Real-Time Actions",
    desc: "Confirm, reschedule, and cancel appointments in real time with full EMR writeback.",
  },
  {
    icon: RefreshCw,
    title: "WhatsApp Confirmations",
    desc: "Booking confirmations and reminders sent automatically via WhatsApp from the same patient thread.",
  },
];

export const chatWidgetFeatures = [
  {
    icon: Bot,
    title: "AI-Powered Responses",
    desc: "AI Agent answers questions, qualifies patient intent, and proposes available appointment slots instantly.",
  },
  {
    icon: CalendarCheck,
    title: "One-Tap Booking",
    desc: "Patient confirms an appointment in one tap. Zavis writes back to your EMR automatically.",
  },
  {
    icon: ArrowRightLeft,
    title: "Instant Human Handoff",
    desc: "Complex cases escalate to your team in under 10 seconds with full conversation context preserved.",
  },
  {
    icon: MessageSquare,
    title: "Continue on WhatsApp",
    desc: "Optionally move the conversation to WhatsApp for ongoing communication and reminders.",
  },
];

export const widgetBenefits = [
  {
    icon: Sparkles,
    title: "Zero Friction Booking",
    desc: "Patients book without leaving your website. No phone calls, no forms, no waiting for callbacks.",
  },
  {
    icon: MessageCircle,
    title: "24/7 Availability",
    desc: "AI-powered widgets work around the clock. Capture leads and book appointments even outside business hours.",
  },
];
