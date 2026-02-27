import {
  Bot,
  CalendarCheck,
  Languages,
  AlertTriangle,
  Clock,
  Shield,
} from "lucide-react";

export const chatAgentFeatures = [
  "Responds instantly on WhatsApp, Instagram, Facebook, LinkedIn, Snapchat, and web — leads that would go cold get booked in minutes",
  "Qualifies intent and collects patient details — your staff handles exceptions, not volume",
  "Live slot search + EMR writeback booking in the same conversation — no manual entry, no double booking",
  "Human handoff in under 10 seconds with full context — complex cases get a real person who already knows the story",
  "Missed-call and no-show recovery automated — every dropped lead gets a second chance, revenue recaptured",
  "Automated reminders with one-tap reschedule — fewer no-shows, every filled slot is revenue recovered",
  "Consent-aware templates for compliant messaging — reduce compliance risk without adding admin work",
  "Summaries and translations on every thread — staff respond faster, patients communicate in their language",
  "Full source and campaign attribution — know which channels and campaigns actually drive bookings",
];

export const voiceAgentFeatures = [
  "Screen pop with patient profile and open tasks — instant context, patients never repeat themselves",
  "Real-time transcript with smart prompts — staff coached in the moment, patients get better answers",
  "Bilingual handling with on-the-fly translation — every patient served in Arabic or English, seamlessly",
  "Live booking and reschedule directly in EMR — no switching between systems, no double entry",
  "Auto-summary with key points, outcomes, and next steps — eliminates manual call notes, saves hours per week",
  "Sentiment analysis: intent polarity, confidence score — spot dissatisfied patients before they leave",
  "Warm transfer with full context at any point — patients never repeat their story",
  "Emergency detection and priority routing — critical cases escalated in seconds, not minutes",
  "Full audit trail, call recording, and compliance retention — built-in, not bolted on",
];

export const agentCapabilities = [
  { icon: Bot, title: "Intent Recognition", desc: "Understands patient intent from natural conversation. Whether booking, rescheduling, or reporting an emergency — the right action happens instantly, no staff time consumed." },
  { icon: CalendarCheck, title: "Real-Time EMR Booking", desc: "Books appointments directly into your EMR using live schedules. Confirmations sent automatically on WhatsApp. Fewer empty slots, zero double entry — revenue captured, cost reduced." },
  { icon: Languages, title: "Multilingual, 24/7", desc: "Handles conversations in Arabic and English with on-the-fly translation. Patients never wait, never get ignored — even at 2 AM on a Friday. No night-shift staffing costs." },
  { icon: AlertTriangle, title: "Emergency Escalation", desc: "Detects emergency intent and routes to priority queues instantly. Human handoff with full context in under 10 seconds. When it matters, a real person steps in — and already knows the story." },
  { icon: Clock, title: "60–90% Handled Without Staff", desc: "AI Agents handle routine queries, bookings, reminders, and follow-ups around the clock. Your team focuses on complex cases — fewer FTEs needed for the same patient experience." },
  { icon: Shield, title: "Compliant by Design", desc: "Consent-aware templates, audit trails, and guardrails on every interaction. Meet healthcare communication standards without adding compliance overhead." },
];
