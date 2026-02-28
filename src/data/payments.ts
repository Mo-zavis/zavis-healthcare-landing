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
    desc: "Generate and send payment links directly within patient conversations on WhatsApp, SMS, or web chat. One-tap payment reduces friction, accelerates collection, and decreases unpaid invoices.",
  },
  {
    icon: Send,
    title: "Automated Payment Reminders",
    desc: "Overdue balances trigger automated follow-ups via WhatsApp. Patients receive gentle reminders with easy payment options, shrinking the accounts receivable cycle without staff chasing payments.",
  },
  {
    icon: BarChart3,
    title: "Revenue Attribution",
    desc: "Every payment links to its source: campaign, channel, doctor, service, and branch. True revenue-per-lead visibility shows exactly which campaigns generate positive ROI.",
  },
  {
    icon: Stethoscope,
    title: "EMR-Linked Invoicing",
    desc: "Invoices sync with your EMR billing system, and payment status updates flow back to the patient record automatically. Zero manual reconciliation keeps data clean with one source of truth.",
  },
  {
    icon: Clock,
    title: "Click Tracking",
    desc: "See exactly when patients open payment links, how long they take to pay, and where drop-offs occur. Optimizing the payment experience recovers revenue at every step of the funnel.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Processing",
    desc: "PCI-compliant payment processing with encrypted links lets patients pay securely without sharing card details over chat. Trust is maintained and compliance is built into every transaction.",
  },
];

export const paymentWorkflow = [
  { step: "Appointment completed", detail: "Treatment details and invoice synced from EMR with no manual data entry" },
  { step: "Payment link generated", detail: "Coordinator or automation creates a secure payment link in one click" },
  { step: "Link sent in patient thread", detail: "WhatsApp message with amount, breakdown, and one-tap pay button for frictionless collection" },
  { step: "Patient pays securely", detail: "PCI-compliant checkout via card or digital wallet, with trust maintained at every step" },
  { step: "Status updated everywhere", detail: "Zavis timeline, EMR billing, and analytics updated in real time for one source of truth and zero reconciliation" },
];

export const paymentStats = [
  { icon: CreditCard, label: "In-Chat Payments", value: "Collect inside conversations with less friction and faster payment" },
  { icon: TrendingUp, label: "Revenue Tracking", value: "Ad click → booking → payment → ROI, with every dirham traced" },
  { icon: Clock, label: "Faster Collection", value: "Automated reminders and easy pay options reduce accounts receivable" },
  { icon: ShieldCheck, label: "PCI Compliant", value: "Secure, encrypted links with trust maintained and compliance built in" },
];
