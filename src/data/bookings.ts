export const coordinatorSteps = [
  { step: "1", text: "Filter live EMR slots by doctor, department, service, and branch" },
  { step: "2", text: "Select patient from Contact 360 with full history and preferences" },
  { step: "3", text: "Confirm booking with MRN and visit ID linked — conflict protection built in" },
  { step: "4", text: "Zavis creates or updates the appointment in EMR with two-way writeback" },
  { step: "5", text: "Confirmation sent on WhatsApp + EMR status updates in real time" },
];

export const aiSteps = [
  { step: "1", text: "AI agent offers best slots based on patient intent, doctor preference, and availability rules" },
  { step: "2", text: "Patient taps to confirm the appointment in the conversation" },
  { step: "3", text: "Zavis creates or updates the appointment in EMR with full writeback" },
  { step: "4", text: "Confirmation and reminders sent automatically on WhatsApp" },
];

export const coordinatorViewFeatures = [
  "Filters for branch, doctor, department, service, date",
  "One-click create, reschedule, or move appointments with conflict protection",
  "Reason codes for reschedules and cancellations",
  "Patient profile on the right with history and preferences",
  "WhatsApp confirmations and follow-ups from the same thread",
  "Full audit trail: who booked, when, and from which channel",
];

export const bookingFlowSteps = [
  { title: "Patient sees & taps the ad", desc: "Immediate entry point into your business via WhatsApp." },
  { title: "Conversation starts in WhatsApp", desc: "No forms, no wait \u2014 an AI Agent responds instantly and guides the flow." },
  { title: "Lead auto-created in Zavis", desc: "Patient details are captured instantly as a contact, with source attribution." },
  { title: "Team Notified", desc: "AI Agent captures patient details, confirms preferences, answers questions." },
  { title: "Zavis syncs booking to EMR", desc: "Appointments are created in real time, synced to the EMR with writeback." },
];
