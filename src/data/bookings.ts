export const coordinatorSteps = [
  { step: "1", text: "Filter live EMR slots by doctor, department, service, and branch — real-time availability, no stale data" },
  { step: "2", text: "Select patient from Contact 360 with full history and preferences — no searching across systems" },
  { step: "3", text: "Confirm booking with MRN and visit ID linked — conflict protection prevents double-booking and lost revenue" },
  { step: "4", text: "Zavis creates or updates the appointment in EMR with two-way writeback — zero double entry, fewer errors" },
  { step: "5", text: "Confirmation sent on WhatsApp + EMR status updates in real time — patients confirmed, no-shows reduced" },
];

export const aiSteps = [
  { step: "1", text: "AI agent offers best slots based on patient intent, doctor preference, and availability — no staff time spent on routine scheduling" },
  { step: "2", text: "Patient taps to confirm the appointment in the conversation — no phone tag, no callbacks needed" },
  { step: "3", text: "Zavis creates the appointment in EMR with full writeback — one source of truth, no manual entry" },
  { step: "4", text: "Confirmation and 24h/12h reminders sent automatically on WhatsApp — fewer no-shows, every slot filled" },
];

export const coordinatorViewFeatures = [
  "Filters for branch, doctor, department, service, date — find the right slot in seconds, not minutes",
  "One-click create, reschedule, or move appointments with conflict protection — no double-bookings, no lost revenue",
  "Reason codes for reschedules and cancellations — track leakage and spot patterns that cost you chairs",
  "Patient profile on the right with history and preferences — staff respond with context, patients feel remembered",
  "WhatsApp confirmations and follow-ups from the same thread — seamless patient experience, zero extra effort",
  "Full audit trail: who booked, when, and from which channel — compliance and attribution built in",
];

export const bookingFlowSteps = [
  { title: "Patient sees & taps the ad", desc: "Immediate entry point via WhatsApp — every ad click tracked with full attribution." },
  { title: "Conversation starts in WhatsApp", desc: "No forms, no hold times. AI Agent responds instantly and qualifies intent — leads don't go cold." },
  { title: "Lead auto-created in Zavis", desc: "Patient details captured as a contact with source attribution. No manual entry, no missed leads." },
  { title: "AI books the appointment", desc: "Live EMR slots offered, patient confirms in one tap. Reminders sent automatically — no-shows drop." },
  { title: "Zavis syncs to your EMR", desc: "Appointment created in real time with two-way writeback. One source of truth — no double entry, fewer errors." },
];
