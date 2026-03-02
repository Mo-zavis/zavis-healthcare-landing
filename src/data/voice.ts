import {
  Phone,
  PhoneIncoming,
  BarChart3,
  Clock,
  ArrowRightLeft,
  Shield,
} from "lucide-react";

// Callab-style: icon + short title + tiny subtitle
export const ctiFeatures = [
  { icon: Phone, title: "CTI Controls", sub: "Answer, Hold, Transfer, Conference" },
  { icon: PhoneIncoming, title: "Screen Pop", sub: "Instant Patient Context on Ring" },
  { icon: BarChart3, title: "Call Attribution", sub: "Source to Booking Tracking" },
  { icon: Clock, title: "Missed-Call Recovery", sub: "Auto-Thread and Callback" },
  { icon: ArrowRightLeft, title: "Warm Transfers", sub: "Full Context Handover" },
  { icon: Shield, title: "Built-In Compliance", sub: "Recording and Consent Logged" },
];

// Tightened to 4 short phrases each
export const coordinatorSteps = [
  "Screen pop with patient profile",
  "Click-to-call from any thread",
  "Book into live EMR schedules",
  "Transfer with full context",
];

export const aiAssistSteps = [
  "Real-time transcript with coaching",
  "Auto summary after every call",
  "Live Arabic-English translation",
  "Sentiment scoring on timeline",
];
