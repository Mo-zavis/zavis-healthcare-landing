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
    desc: "Real-time doctor availability pulled directly from your EMR ensures patients always see accurate open slots. Self-service booking eliminates double bookings while coordinators focus on exceptions.",
  },
  {
    icon: MapPin,
    title: "Multi-Filter Selection",
    desc: "Patients select doctor, department, branch, and service from your live EMR data. Structured self-service reduces coordinator phone time and increases booking completion rates.",
  },
  {
    icon: Clock,
    title: "Real-Time Actions",
    desc: "Confirm, reschedule, and cancel appointments in real time with full EMR writeback. A single source of truth across systems eliminates double entry, reduces errors, and saves admin time.",
  },
  {
    icon: RefreshCw,
    title: "WhatsApp Confirmations",
    desc: "Booking confirmations and reminders send automatically via WhatsApp, reaching patients on the channel they use daily. Automated reminders reduce no-shows and keep appointment slots filled.",
  },
];

export const chatWidgetFeatures = [
  {
    icon: Bot,
    title: "AI-Powered Responses",
    desc: "AI Agents answer patient questions, qualify intent, and propose available slots instantly. 24/7 lead capture converts website visitors into booked appointments, even outside business hours.",
  },
  {
    icon: CalendarCheck,
    title: "One-Tap Booking",
    desc: "Patients confirm an appointment in one tap, and Zavis writes back to your EMR automatically. Removing every friction point between interest and booking increases completed appointments.",
  },
  {
    icon: ArrowRightLeft,
    title: "Instant Human Handoff",
    desc: "Complex cases escalate to your team in under 10 seconds with full conversation context preserved. The receiving agent already knows the patient's story, so care continues without delay.",
  },
  {
    icon: MessageSquare,
    title: "Continue on WhatsApp",
    desc: "Move the conversation to WhatsApp for ongoing communication and reminders. Meeting patients on the channel they prefer drives higher engagement and stronger follow-through on care plans.",
  },
];

export const widgetBenefits = [
  {
    icon: Sparkles,
    title: "Self-Service That Saves You Money",
    desc: "Patients book without calling your front desk. Fewer inbound calls mean fewer coordinators needed, reducing operational cost while improving the patient experience through faster, frictionless scheduling.",
  },
  {
    icon: MessageCircle,
    title: "Revenue That Never Sleeps",
    desc: "AI-powered widgets work around the clock, capturing leads and booking appointments at 2 AM on a Friday. Always-on patient engagement fills slots that would otherwise go empty.",
  },
];
