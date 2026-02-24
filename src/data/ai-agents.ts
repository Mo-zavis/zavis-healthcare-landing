import {
  Bot,
  CalendarCheck,
  Languages,
  AlertTriangle,
  Clock,
  Shield,
} from "lucide-react";

export const chatAgentFeatures = [
  "Plug into WhatsApp, Instagram, Facebook, LinkedIn, Snapchat, and web chat",
  "Qualify intent and collect patient details automatically",
  "Live slot search + EMR writeback booking in the same conversation",
  "Human handoff in under 10 seconds with full context",
  "Emergency escalation to priority queues with instant alerts",
  "Automated reminders, no-show recapture, and post-visit follow-ups",
  "Consent-aware templates for compliant messaging",
  "Summaries and translations on every thread",
  "Source and campaign attribution (UTM, GCLID, FBCLID) carried to analytics",
];

export const voiceAgentFeatures = [
  "Screen pop with patient profile and open tasks at answer",
  "Real-time transcript with smart prompts for coordinators",
  "Bilingual handling with on-the-fly translation during the call",
  "Live booking and reschedule directly in EMR from the call screen",
  "Auto-summary with key points, outcomes, and next steps",
  "Sentiment analysis: intent polarity, confidence score, coach prompts saved to timeline",
  "Warm transfer to a coordinator with full context at any point",
  "Emergency detection and priority routing with instant alerts",
  "Full audit trail, call recording, and compliance retention",
];

export const agentCapabilities = [
  { icon: Bot, title: "Intent Recognition", desc: "Understands patient intent from natural conversation, whether booking, rescheduling, asking about services, or reporting an emergency." },
  { icon: CalendarCheck, title: "Real-Time EMR Booking", desc: "Books appointments directly into your EMR using live schedule availability. Confirmations sent automatically on WhatsApp." },
  { icon: Languages, title: "Multilingual Support", desc: "Handles conversations in Arabic and English with on-the-fly translation. No language barriers for your patients." },
  { icon: AlertTriangle, title: "Emergency Escalation", desc: "Detects emergency intent and routes to priority queues instantly. Human handoff with full context in under 10 seconds." },
  { icon: Clock, title: "24/7 Availability", desc: "AI Agents never sleep. Handle patient inquiries, bookings, and follow-ups around the clock without staffing overhead." },
  { icon: Shield, title: "Compliant Messaging", desc: "Consent-aware templates and audit trails ensure every interaction meets healthcare communication standards." },
];
