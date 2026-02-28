import {
  Phone,
  PhoneIncoming,
  BarChart3,
  Clock,
  ArrowRightLeft,
  Shield,
} from "lucide-react";

export const ctiFeatures = [
  { icon: Phone, title: "Native CTI Controls Built into Zavis", desc: "Answer, hold, mute, transfer, conference, and wrap codes all live inside Zavis. No separate call center software required." },
  { icon: PhoneIncoming, title: "Screen Pop Delivers Instant Patient Context", desc: "Patient profile, open tasks, and prior conversations appear the moment a call connects. Staff resolve inquiries faster and patients feel recognized from the first second." },
  { icon: BarChart3, title: "Every Call Tracked from Source to Booking", desc: "Map call queues to clinics and departments. Campaign and branch numbers provide full attribution so you know which calls drive revenue." },
  { icon: Clock, title: "Missed-Call Recovery That Captures Every Inquiry", desc: "Every missed call auto-creates a thread, sends a template, captures preferred time, and triggers a callback with an SLA timer. Missed calls become booked appointments." },
  { icon: ArrowRightLeft, title: "Warm Transfers with Full Patient Context", desc: "Transfer to another team member with full audit trail and conversation context. Patients are handed off seamlessly and never need to repeat their story." },
  { icon: Shield, title: "Built-In Compliance at No Extra Cost", desc: "Recording, disposition, consent, and audit artifacts are saved automatically. Compliance is handled without manual paperwork or additional admin headcount." },
];

export const coordinatorSteps = [
  "Incoming call triggers a screen pop with patient profile and history, giving instant context and eliminating repeated questions",
  "Click-to-call from any thread with native CTI controls. No separate call center software needed, reducing tool spend",
  "Book inside Zavis using live EMR schedules. Wrap codes and outcomes are logged automatically with zero double entry",
  "Warm transfer with full audit trail. Patient context passes seamlessly so the patient never repeats their story",
  "Call recording attaches to the same timeline. SLA timers auto-start if follow-up is needed, ensuring nothing falls through",
];

export const aiAssistSteps = [
  "Real-time transcript with smart prompts coaches staff in the moment, helping patients get better answers faster",
  "Auto summary captures key points and next steps. No manual call notes required, saving hours of admin time per week",
  "Live translation for bilingual calls handles Arabic-English on-the-fly so every patient communicates comfortably",
  "Sentiment analysis (beta) provides intent polarity and confidence scores, helping identify dissatisfied patients early",
  "Missed calls trigger an auto thread, callback task, SLA timer, and template send. Every missed call becomes a recovery opportunity",
  "Campaign and branch numbers are preserved on every call, providing full attribution and true cost-per-booking data",
];
