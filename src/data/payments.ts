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
    desc: "Generate and send payment links directly within patient conversations on WhatsApp, SMS, or web chat. One tap to pay.",
  },
  {
    icon: Send,
    title: "Automated Payment Reminders",
    desc: "Overdue balances trigger automated follow-ups via WhatsApp. Patients receive gentle reminders with easy payment options.",
  },
  {
    icon: BarChart3,
    title: "Revenue Attribution",
    desc: "Every payment is linked to its source: campaign, channel, doctor, service, and branch. See true revenue per lead.",
  },
  {
    icon: Stethoscope,
    title: "EMR-Linked Invoicing",
    desc: "Invoices sync with your EMR billing system. Payment status updates flow back to the patient record automatically.",
  },
  {
    icon: Clock,
    title: "Click Tracking",
    desc: "See exactly when patients open payment links, how long they take to pay, and where drop-offs occur.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Processing",
    desc: "PCI-compliant payment processing with encrypted links. Patients pay securely without sharing card details over chat.",
  },
];

export const paymentWorkflow = [
  { step: "Appointment completed", detail: "Treatment details and invoice synced from EMR" },
  { step: "Payment link generated", detail: "Coordinator or automation creates a secure payment link" },
  { step: "Link sent in patient thread", detail: "WhatsApp message with amount, breakdown, and one-tap pay button" },
  { step: "Patient pays securely", detail: "PCI-compliant checkout, card or digital wallet" },
  { step: "Status updated everywhere", detail: "Zavis timeline, EMR billing, and analytics updated in real time" },
];

export const paymentStats = [
  { icon: CreditCard, label: "In-Chat Payments", value: "Send & collect inside conversations" },
  { icon: TrendingUp, label: "Revenue Tracking", value: "Ad click → booking → payment → ROI" },
  { icon: Clock, label: "Faster Collection", value: "Reduce accounts receivable cycle" },
  { icon: ShieldCheck, label: "PCI Compliant", value: "Secure, encrypted payment links" },
];
