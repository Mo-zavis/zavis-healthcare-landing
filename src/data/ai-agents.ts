import {
  Bot,
  CalendarCheck,
  Languages,
  AlertTriangle,
  Clock,
  Shield,
} from "lucide-react";

export const chatAgentFeatures = [
  "Responds instantly on WhatsApp, Instagram, Facebook, LinkedIn, Snapchat, and web. Leads are engaged and booked within minutes of first contact.",
  "Qualifies intent and collects patient details automatically. Your staff focuses on exceptions and complex cases, not routine volume.",
  "Live slot search combined with EMR writeback books appointments in the same conversation. No manual entry, no double booking.",
  "Human handoff completes in under 10 seconds with full context. Complex cases reach a real person who already knows the patient's situation.",
  "Missed-call and no-show recovery runs automatically. Every dropped lead receives follow-up, and lost revenue is recaptured.",
  "Automated reminders with one-tap reschedule keep your schedule full and reduce no-shows across every location.",
  "Consent-aware templates ensure compliant messaging on every interaction, reducing compliance risk without additional admin work.",
  "Summaries and translations are generated on every thread. Staff respond faster and patients communicate in their preferred language.",
  "Full source and campaign attribution connects every booking to the channel and campaign that generated it.",
];

export const voiceAgentFeatures = [
  "Screen pop with patient profile and open tasks provides instant context so patients never repeat themselves.",
  "Real-time transcript with smart prompts coaches staff in the moment, helping patients receive better answers.",
  "Bilingual handling with on-the-fly translation serves every patient in Arabic or English, seamlessly.",
  "Live booking and reschedule directly in EMR eliminates switching between systems and prevents double entry.",
  "Auto-summary captures key points, outcomes, and next steps. Manual call notes are eliminated, saving hours per week.",
  "Sentiment analysis measures intent polarity and confidence score, helping identify dissatisfied patients before they leave.",
  "Warm transfer with full context at any point ensures patients never repeat their story to the next team member.",
  "Emergency detection and priority routing escalates critical cases in seconds, not minutes.",
  "Full audit trail, call recording, and compliance retention are built in from day one.",
];

export const agentCapabilities = [
  { icon: Bot, title: "Intelligent Intent Recognition and Routing", desc: "Understands patient intent from natural conversation. Whether a patient is booking, rescheduling, or reporting an emergency, the right action happens instantly with no staff time consumed." },
  { icon: CalendarCheck, title: "Real-Time EMR Booking", desc: "Books appointments directly into your EMR using live schedules. Confirmations are sent automatically on WhatsApp. Fewer empty slots, zero double entry, and revenue captured at every step." },
  { icon: Languages, title: "Multilingual, 24/7", desc: "Handles conversations in Arabic and English with on-the-fly translation. Patients receive immediate responses at any hour, including nights and weekends. No night-shift staffing costs required." },
  { icon: AlertTriangle, title: "Emergency Escalation", desc: "Detects emergency intent and routes to priority queues instantly. Human handoff with full context completes in under 10 seconds. When it matters, a real person steps in and already knows the story." },
  { icon: Clock, title: "AI Handles 60 to 90 Percent of Routine Patient Queries", desc: "AI Agents handle routine queries, bookings, reminders, and follow-ups around the clock. Your team focuses on complex cases, requiring fewer FTEs for the same patient experience." },
  { icon: Shield, title: "Compliant by Design", desc: "Consent-aware templates, audit trails, and guardrails on every interaction. Healthcare communication standards are met without adding compliance overhead." },
];
