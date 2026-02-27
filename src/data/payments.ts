import {
  CreditCard,
  Send,
  BarChart3,
  Link2,
  Clock,
  ShieldCheck,
  Stethoscope,
  TrendingUp,
} from "lucide-react";

export const paymentFeatures = [
  {
    icon: Link2,
    title: "In-Chat Payment Links",
    desc: "Generate and send payment links directly within patient conversations on WhatsApp, SMS, or web chat. One tap to pay — reduce payment friction, collect faster, fewer unpaid invoices.",
  },
  {
    icon: Send,
    title: "Automated Payment Reminders",
    desc: "Overdue balances trigger automated follow-ups via WhatsApp. Patients receive gentle reminders with easy payment options — accounts receivable cycle shrinks without staff chasing payments.",
  },
  {
    icon: BarChart3,
    title: "Revenue Attribution",
    desc: "Every payment linked to its source: campaign, channel, doctor, service, and branch. See true revenue per lead — know exactly which campaigns pay for themselves and which don't.",
  },
  {
    icon: Stethoscope,
    title: "EMR-Linked Invoicing",
    desc: "Invoices sync with your EMR billing system. Payment status updates flow back to the patient record automatically — zero manual reconciliation, fewer errors, one source of truth.",
  },
  {
    icon: Clock,
    title: "Click Tracking",
    desc: "See exactly when patients open payment links, how long they take to pay, and where drop-offs occur. Optimize the payment experience — every percentage point of conversion is revenue recovered.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Processing",
    desc: "PCI-compliant payment processing with encrypted links. Patients pay securely without sharing card details over chat — trust maintained, compliance built in, not bolted on.",
  },
];

export const paymentWorkflow = [
  { step: "Appointment completed", detail: "Treatment details and invoice synced from EMR — no manual data entry" },
  { step: "Payment link generated", detail: "Coordinator or automation creates a secure payment link — one click, not a phone call" },
  { step: "Link sent in patient thread", detail: "WhatsApp message with amount, breakdown, and one-tap pay button — frictionless collection" },
  { step: "Patient pays securely", detail: "PCI-compliant checkout, card or digital wallet — trust maintained, payment collected" },
  { step: "Status updated everywhere", detail: "Zavis timeline, EMR billing, and analytics updated in real time — one source of truth, zero reconciliation" },
];

export const paymentStats = [
  { icon: CreditCard, label: "In-Chat Payments", value: "Collect inside conversations — less friction, faster payment" },
  { icon: TrendingUp, label: "Revenue Tracking", value: "Ad click → booking → payment → ROI — every dirham traced" },
  { icon: Clock, label: "Faster Collection", value: "Reduce accounts receivable — automated reminders, easy pay" },
  { icon: ShieldCheck, label: "PCI Compliant", value: "Secure, encrypted links — trust maintained, compliance built in" },
];
