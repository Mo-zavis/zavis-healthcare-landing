import {
  Phone,
  PhoneIncoming,
  BarChart3,
  Clock,
  ArrowRightLeft,
  Shield,
} from "lucide-react";

export const ctiFeatures = [
  { icon: Phone, title: "Native CTI Controls", desc: "Answer, hold, mute, transfer, conference, wrap codes \u2014 all inside Zavis." },
  { icon: PhoneIncoming, title: "Screen Pop", desc: "Patient match, open tasks, and prior conversations appear instantly on incoming calls." },
  { icon: BarChart3, title: "Call Attribution", desc: "Map call queues to clinics and departments for routing and reporting. Separate campaign and main numbers." },
  { icon: Clock, title: "Missed-Call Automation", desc: "Opens a thread, triggers callback, and starts an SLA timer automatically." },
  { icon: ArrowRightLeft, title: "Warm Transfer", desc: "Full audit trail with context when transferring to another team member." },
  { icon: Shield, title: "Compliance Ready", desc: "Recording, disposition, consent, and audit artifacts saved for compliance." },
];

export const coordinatorSteps = [
  "Incoming call \u2192 screen pop with patient profile, open tasks, and prior conversations",
  "Click-to-call from any thread with native CTI controls: answer, hold, mute, transfer, conference",
  "Book inside Zavis using live EMR schedules with wrap codes and outcomes logged",
  "Warm transfer with full audit trail and context passed to the next team member",
  "Call recording attached to the same conversation timeline; SLA timers start if follow-up needed",
];

export const aiAssistSteps = [
  "Real-time transcript with smart prompts displayed during the call",
  "Auto summary with key points, outcomes, and next steps captured to the thread",
  "Live translation for bilingual calls with on-the-fly Arabic-English support",
  "Sentiment analysis (beta): intent polarity, confidence score, and coach prompts saved to the timeline",
  "Missed call \u2192 auto open chat thread with callback task, SLA timer, and template sent",
  "Campaign and branch numbers preserved for attribution and reporting",
];
