import {
  Phone,
  PhoneIncoming,
  BarChart3,
  Clock,
  ArrowRightLeft,
  Shield,
} from "lucide-react";

export const ctiFeatures = [
  { icon: Phone, title: "Native CTI Controls", desc: "Answer, hold, mute, transfer, conference, wrap codes — all inside Zavis. No separate call center software to pay for." },
  { icon: PhoneIncoming, title: "Screen Pop = Instant Context", desc: "Patient profile, open tasks, and prior conversations appear instantly. Staff never ask patients to repeat themselves — faster resolution, better experience." },
  { icon: BarChart3, title: "Every Call Tracked to Revenue", desc: "Map call queues to clinics and departments. Campaign and branch numbers for attribution — know which calls drive bookings and which don't." },
  { icon: Clock, title: "Missed-Call Revenue Recovery", desc: "Every missed call auto-creates a thread, sends a template, captures preferred time, and triggers callback with SLA timer. Every unanswered call is lost revenue recovered." },
  { icon: ArrowRightLeft, title: "Warm Transfer, Zero Repetition", desc: "Transfer to another team member with full audit trail and conversation context. Patients are handed off seamlessly — they never repeat their story." },
  { icon: Shield, title: "Compliance Without Extra Cost", desc: "Recording, disposition, consent, and audit artifacts saved automatically. No manual compliance paperwork — reduce risk without adding admin headcount." },
];

export const coordinatorSteps = [
  "Incoming call \u2192 screen pop with patient profile and history — instant context eliminates repeated questions",
  "Click-to-call from any thread with native CTI controls — no separate call center software needed, lower tool spend",
  "Book inside Zavis using live EMR schedules — wrap codes and outcomes logged automatically, zero double entry",
  "Warm transfer with full audit trail — patient context passed seamlessly, no repetition, better experience",
  "Call recording attached to the same timeline — SLA timers auto-start if follow-up needed, nothing falls through",
];

export const aiAssistSteps = [
  "Real-time transcript with smart prompts — staff coached in the moment, patients get better answers faster",
  "Auto summary with key points and next steps — no manual call notes, hours of admin time eliminated per week",
  "Live translation for bilingual calls — Arabic-English on-the-fly, every patient communicates comfortably",
  "Sentiment analysis (beta): intent polarity and confidence scores — spot dissatisfied patients before they leave your practice",
  "Missed call \u2192 auto thread, callback task, SLA timer, template sent — every missed call is revenue recovered automatically",
  "Campaign and branch numbers preserved — full attribution on every call, know your true cost-per-booking",
];
