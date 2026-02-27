import {
  ArrowRightLeft,
  CalendarCheck,
  FileText,
  Stethoscope,
  Users,
  Shield,
  RefreshCw,
  Database,
  Zap,
  BarChart3,
} from "lucide-react";

export const emrFeatures = [
  {
    icon: ArrowRightLeft,
    title: "Bidirectional Sync",
    desc: "Every booking, cancellation, and reschedule syncs both ways in real time. Zero double entry — fewer errors, less admin time, one source of truth across systems.",
  },
  {
    icon: CalendarCheck,
    title: "Live Schedule Access",
    desc: "Pull real-time doctor availability directly from your EMR. Coordinators and AI agents book into actual open slots — no stale data, no double bookings, no phone-tag.",
  },
  {
    icon: FileText,
    title: "MRN Matching",
    desc: "Automatically match incoming patients to existing medical records by MRN, phone, or email. No duplicate profiles — clean data, faster check-in, fewer billing errors.",
  },
  {
    icon: Stethoscope,
    title: "Department & Service Mapping",
    desc: "Map your EMR departments, services, and provider schedules into Zavis. Patients self-select specialty, branch, and doctor — self-service that actually works.",
  },
  {
    icon: Users,
    title: "Patient Profile Sync",
    desc: "Demographics, visit history, and insurance details flow from your EMR into Zavis automatically. Agents see the full picture before they respond — faster, more personalized care.",
  },
  {
    icon: Shield,
    title: "Compliance & Audit Trail",
    desc: "Every data exchange logged with timestamps. HIPAA and DHA compliance built in — your IT team signs off once, not every quarter.",
  },
];

export const emrCapabilities = [
  {
    icon: Database,
    title: "Multi-EMR Support",
    desc: "Connect to any EMR or PMS — whether you run a single clinic on a local system or a hospital group across multiple platforms. One integration layer, all your systems unified.",
  },
  {
    icon: Zap,
    title: "Real-Time Webhooks",
    desc: "EMR events trigger instant actions in Zavis — new booking creates a thread, cancellation sends a rebook offer, lab results notify the patient. No delays, no manual steps.",
  },
  {
    icon: RefreshCw,
    title: "Automated Writeback",
    desc: "Bookings created in Zavis — by coordinators, AI agents, or patients themselves — write back to your EMR automatically. Your EMR stays the source of truth without extra work.",
  },
  {
    icon: BarChart3,
    title: "Revenue Attribution",
    desc: "UTM, campaign, and ad source data travel with each booking into your EMR. Know exactly which ad campaign, keyword, or channel drove each patient — stop spending blind.",
  },
];
