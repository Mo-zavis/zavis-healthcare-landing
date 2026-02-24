import {
  Smile,
  Eye,
  Droplets,
  Bone,
  Ear,
  Clock,
  Brain,
  PawPrint,
  type LucideIcon,
} from "lucide-react";

export interface SpecialtyData {
  slug: string;
  name: string;
  icon: LucideIcon;
  badge: string;
  heroTitle: string;
  heroAccent: string;
  heroDescription: string;
  painPoints: { title: string; desc: string }[];
  features: { title: string; desc: string }[];
  workflows: { step: string; detail: string }[];
  resultHeading: string;
  results: { metric: string; description: string }[];
  ctaHeading: string;
  ctaDescription: string;
}

export const specialties: Record<string, SpecialtyData> = {
  dermatology: {
    slug: "dermatology",
    name: "Dermatology",
    icon: Droplets,
    badge: "Zavis for Dermatology",
    heroTitle: "Fill your clinic calendar with",
    heroAccent: "qualified skin consults",
    heroDescription:
      "From acne inquiries to cosmetic consultations — capture every lead across WhatsApp, Instagram, and web, qualify with AI, and book directly into your EMR.",
    painPoints: [
      {
        title: "Scattered inquiries across DMs and calls",
        desc: "Patients reach out on Instagram for cosmetic queries, WhatsApp for follow-ups, and phone for emergencies — your team juggles five inboxes.",
      },
      {
        title: "High no-show rates for cosmetic consults",
        desc: "Cosmetic patients book on impulse and forget. Without automated reminders and easy rescheduling, chairs sit empty.",
      },
      {
        title: "Treatment plan drop-off",
        desc: "Patients start a treatment series but don't return for sessions 2, 3, or 4. No automated follow-up means lost revenue.",
      },
      {
        title: "No visibility into ad ROI",
        desc: "You spend on Instagram and Google Ads for cosmetic services but can't trace which campaigns actually drive booked appointments.",
      },
    ],
    features: [
      {
        title: "Unified inbox for every channel",
        desc: "Instagram DMs, WhatsApp, website chat, and calls — one thread per patient with full history, so your team never loses context.",
      },
      {
        title: "AI triage and qualification",
        desc: "AI Agents ask about skin concerns, treatment history, and preferences, then route to the right dermatologist with pre-qualified details.",
      },
      {
        title: "Smart recall for treatment series",
        desc: "Automated reminders for chemical peels, laser sessions, and follow-up visits. Patients get prompted at the right interval via WhatsApp.",
      },
      {
        title: "Cosmetic consultation booking",
        desc: "Live EMR slots for specific procedures and doctors. Patients pick their preferred time, confirm in one tap, and get WhatsApp reminders.",
      },
      {
        title: "Campaign attribution end to end",
        desc: "Track every Instagram ad, Google campaign, and influencer referral from click to booked appointment to collected revenue.",
      },
      {
        title: "Post-procedure follow-up",
        desc: "Automated care instructions, medication reminders, and outcome checks sent via WhatsApp after every procedure.",
      },
    ],
    workflows: [
      { step: "Patient DMs on Instagram about skin concern", detail: "Lead auto-created in Zavis with source attribution" },
      { step: "AI Agent qualifies and collects details", detail: "Skin type, concern, treatment history, preferred doctor" },
      { step: "Live slot search and booking", detail: "EMR availability checked in real time, appointment created with writeback" },
      { step: "Confirmation + reminders via WhatsApp", detail: "24h and 2h before visit, with easy reschedule link" },
      { step: "Post-visit follow-up automation", detail: "Care instructions, next session reminder, review request" },
    ],
    resultHeading: "What dermatology practices see with Zavis",
    results: [
      { metric: "3x more consultations booked", description: "from Instagram and WhatsApp leads that were previously lost" },
      { metric: "70% reduction in no-shows", description: "with automated WhatsApp reminders and easy rescheduling" },
      { metric: "Full treatment series completion", description: "automated recall keeps patients on track across multiple sessions" },
      { metric: "Clear ad ROI", description: "every campaign tracked from click to revenue by procedure and doctor" },
    ],
    ctaHeading: "Ready to grow your dermatology practice?",
    ctaDescription: "See how Zavis helps dermatology clinics fill chairs and keep patients on track.",
  },

  optometry: {
    slug: "optometry",
    name: "Optometry",
    icon: Eye,
    badge: "Zavis for Optometry",
    heroTitle: "Never miss an annual exam with",
    heroAccent: "intelligent recall",
    heroDescription:
      "Automate annual exam reminders, contact lens reorders, and follow-ups — so your optometry practice stays booked year-round.",
    painPoints: [
      {
        title: "Annual exam recall is manual and inconsistent",
        desc: "Staff spend hours calling patients who are due for annual exams. Many slip through the cracks and visit competitors.",
      },
      {
        title: "Contact lens reorder drop-off",
        desc: "Patients forget to reorder lenses on time. Without proactive outreach, they order elsewhere or skip altogether.",
      },
      {
        title: "Multiple appointment types to manage",
        desc: "Eye exams, contact fittings, follow-ups, pediatric screenings — each requires different scheduling logic.",
      },
      {
        title: "Limited online booking for complex visits",
        desc: "Patients want to book online but your system can't handle appointment types that require specific equipment or time slots.",
      },
    ],
    features: [
      {
        title: "Automated annual recall campaigns",
        desc: "WhatsApp messages sent automatically when patients are due for their annual exam, with one-tap booking into your EMR.",
      },
      {
        title: "Contact lens reorder reminders",
        desc: "Proactive outreach when a patient's lens supply is running low, with direct booking for fitting or pickup.",
      },
      {
        title: "Smart scheduling by appointment type",
        desc: "Different slot durations and equipment requirements handled automatically. Comprehensive exams, fittings, and quick checks all book correctly.",
      },
      {
        title: "Pediatric screening campaigns",
        desc: "Targeted outreach to families for back-to-school eye exams and pediatric screenings with age-appropriate scheduling.",
      },
      {
        title: "AI-powered patient qualification",
        desc: "AI Agent asks about vision changes, insurance, and preferences before routing to the right optometrist.",
      },
      {
        title: "Post-exam follow-up automation",
        desc: "Prescription ready notifications, adjustment reminders, and satisfaction surveys sent automatically.",
      },
    ],
    workflows: [
      { step: "Annual recall trigger", detail: "Zavis identifies patients due for exam based on last visit date" },
      { step: "WhatsApp reminder sent", detail: "Personalized message with one-tap booking link" },
      { step: "Patient books preferred slot", detail: "Live EMR availability by optometrist and exam type" },
      { step: "Pre-visit preparation", detail: "Insurance verification reminder and intake form link" },
      { step: "Post-visit automation", detail: "Prescription notification, lens order follow-up, next annual reminder scheduled" },
    ],
    resultHeading: "What optometry practices see with Zavis",
    results: [
      { metric: "85% annual recall rate", description: "up from 40% with manual calling" },
      { metric: "Contact lens reorders doubled", description: "proactive reminders catch patients before they lapse" },
      { metric: "Zero scheduling conflicts", description: "smart slot management handles every appointment type" },
      { metric: "Full patient lifecycle tracked", description: "from first exam to annual recall, every touchpoint in one timeline" },
    ],
    ctaHeading: "Ready to fill your optometry schedule?",
    ctaDescription: "See how Zavis keeps patients coming back year after year.",
  },

  orthopedics: {
    slug: "orthopedics",
    name: "Orthopedics",
    icon: Bone,
    badge: "Zavis for Orthopedics",
    heroTitle: "Streamline complex patient journeys from",
    heroAccent: "consult to recovery",
    heroDescription:
      "Manage multi-visit treatment plans, surgical prep communications, and post-op follow-ups — all from one platform connected to your EMR.",
    painPoints: [
      {
        title: "Complex multi-visit treatment coordination",
        desc: "Orthopedic patients often need consults, imaging, surgery, and months of PT. Coordinating across departments is a nightmare.",
      },
      {
        title: "Surgical prep communication gaps",
        desc: "Pre-op instructions, lab requirements, and clearances require multiple touchpoints. Patients miss steps and procedures get delayed.",
      },
      {
        title: "Post-operative follow-up drop-off",
        desc: "Patients skip PT sessions or miss wound check appointments. Without active outreach, outcomes suffer.",
      },
      {
        title: "High-value leads lost to slow response",
        desc: "Sports injury patients and joint replacement candidates expect fast responses. Delays push them to competitors.",
      },
    ],
    features: [
      {
        title: "Multi-visit journey management",
        desc: "Track patients across consultation, imaging, surgical prep, procedure, and recovery — all in one timeline.",
      },
      {
        title: "Surgical prep automation",
        desc: "Automated pre-op instruction delivery, lab work reminders, clearance follow-ups, and day-of surgery communication.",
      },
      {
        title: "PT and rehab scheduling",
        desc: "Book physical therapy series directly in your EMR. Automated reminders keep patients on their rehab schedule.",
      },
      {
        title: "Post-op outcome tracking",
        desc: "Automated check-ins for pain levels, mobility progress, and wound healing — with escalation to clinical staff when needed.",
      },
      {
        title: "Instant lead response for injuries",
        desc: "AI Agent responds to urgent inquiries within seconds, qualifies the case, and books the first available consult.",
      },
      {
        title: "Referral coordination",
        desc: "Streamline referrals from primary care, track referral sources, and close the loop with referring physicians.",
      },
    ],
    workflows: [
      { step: "Patient inquiry about knee pain", detail: "AI qualifies urgency, insurance, and injury details" },
      { step: "Consult booked with orthopedic surgeon", detail: "Live EMR slots, WhatsApp confirmation" },
      { step: "Imaging and pre-surgical prep", detail: "Automated MRI scheduling, lab reminders, pre-op instructions" },
      { step: "Surgery day communication", detail: "Day-of reminders, family updates, post-op instructions" },
      { step: "Recovery and PT follow-up", detail: "PT session series booked, progress check-ins, outcome surveys" },
    ],
    resultHeading: "What orthopedic practices see with Zavis",
    results: [
      { metric: "95% pre-op compliance", description: "automated prep workflows ensure patients arrive ready" },
      { metric: "40% fewer missed PT sessions", description: "WhatsApp reminders keep patients on their rehab plan" },
      { metric: "Faster lead-to-consult", description: "AI responds in seconds to sports injury and joint pain inquiries" },
      { metric: "Complete surgical journey tracked", description: "from first inquiry through full recovery in one timeline" },
    ],
    ctaHeading: "Ready to streamline your orthopedic operations?",
    ctaDescription: "See how Zavis manages complex patient journeys from consult to recovery.",
  },

  ent: {
    slug: "ent",
    name: "ENT",
    icon: Ear,
    badge: "Zavis for ENT",
    heroTitle: "Manage seasonal surges and complex cases with",
    heroAccent: "intelligent automation",
    heroDescription:
      "From allergy season spikes to hearing evaluations and surgical follow-ups — automate patient communication and keep your ENT practice running smoothly.",
    painPoints: [
      {
        title: "Seasonal volume spikes overwhelm staff",
        desc: "Allergy season, cold/flu waves, and back-to-school periods create unpredictable surges that your front desk can't keep up with.",
      },
      {
        title: "Hearing evaluation scheduling complexity",
        desc: "Audiometry requires specific equipment, room availability, and time slots. Manual scheduling leads to conflicts and gaps.",
      },
      {
        title: "Surgical follow-up gaps",
        desc: "Tonsillectomy, sinus surgery, and septoplasty patients need structured post-op care. Follow-ups are inconsistent.",
      },
      {
        title: "Allergy shot series management",
        desc: "Immunotherapy patients need regular injections on a strict schedule. Drop-offs reduce efficacy and revenue.",
      },
    ],
    features: [
      {
        title: "Surge capacity with AI",
        desc: "AI Agents handle the spike — qualifying allergies vs. infections, booking the right appointment type, and routing urgent cases to staff.",
      },
      {
        title: "Specialized hearing evaluation booking",
        desc: "Equipment-aware scheduling ensures audiometry rooms and tools are available. Patients book the right evaluation type.",
      },
      {
        title: "Post-surgical care automation",
        desc: "Structured follow-up sequences for every procedure type: tonsillectomy day 3/7/14 check-ins, sinus surgery irrigation reminders.",
      },
      {
        title: "Allergy shot series tracking",
        desc: "Automated reminders for immunotherapy appointments. Track injection schedule adherence and send alerts for missed doses.",
      },
      {
        title: "Multi-location ENT management",
        desc: "Manage multiple clinic locations with branch-specific scheduling, reporting, and phone numbers from one dashboard.",
      },
      {
        title: "Referral tracking",
        desc: "Track referrals from primary care and pediatricians. Close the loop with referring doctors and measure referral conversion.",
      },
    ],
    workflows: [
      { step: "Patient calls about persistent sinus issues", detail: "AI qualifies symptoms, duration, and urgency" },
      { step: "Routed to the right appointment type", detail: "Consultation, hearing test, or urgent same-day visit" },
      { step: "Booked with appropriate specialist", detail: "ENT surgeon, audiologist, or allergist based on need" },
      { step: "Pre-visit instructions sent", detail: "Medication hold requirements, insurance info, forms" },
      { step: "Post-visit follow-up sequence", detail: "Recovery check-ins, medication reminders, next appointment scheduling" },
    ],
    resultHeading: "What ENT practices see with Zavis",
    results: [
      { metric: "Handle 3x call volume during peak season", description: "AI absorbs seasonal surges without additional staff" },
      { metric: "90% allergy shot series completion", description: "automated reminders keep immunotherapy patients on schedule" },
      { metric: "Zero equipment scheduling conflicts", description: "smart booking handles audiometry room requirements" },
      { metric: "Complete procedure follow-up", description: "every surgical patient gets structured post-op care" },
    ],
    ctaHeading: "Ready to handle your ENT practice's complexity?",
    ctaDescription: "See how Zavis manages seasonal surges, specialized scheduling, and surgical follow-ups.",
  },

  "urgent-care": {
    slug: "urgent-care",
    name: "Urgent Care",
    icon: Clock,
    badge: "Zavis for Urgent Care",
    heroTitle: "Convert walk-ins into",
    heroAccent: "long-term patients",
    heroDescription:
      "Capture every urgent care visit, follow up automatically, and build lasting patient relationships — turning one-time visits into ongoing care.",
    painPoints: [
      {
        title: "Walk-ins disappear after one visit",
        desc: "Patients come for an urgent need and never return. Without follow-up, you lose the lifetime value of every walk-in.",
      },
      {
        title: "After-hours inquiry management",
        desc: "Patients search for urgent care at night and weekends. Without 24/7 response, they go to the ER or a competitor.",
      },
      {
        title: "Primary care referral handoff gaps",
        desc: "You recommend PCP follow-up but patients never schedule. The referral loop stays open.",
      },
      {
        title: "Wait time communication is nonexistent",
        desc: "Patients want to know current wait times before driving over. No way to communicate this proactively.",
      },
    ],
    features: [
      {
        title: "24/7 AI-powered triage",
        desc: "AI Agent responds instantly to after-hours inquiries, qualifies urgency, and either books a visit or directs to ER for emergencies.",
      },
      {
        title: "Walk-in to follow-up conversion",
        desc: "Every walk-in patient gets captured in Zavis. Automated follow-up confirms they're feeling better and offers ongoing care.",
      },
      {
        title: "PCP referral coordination",
        desc: "When you recommend primary care follow-up, Zavis automates the scheduling prompt and tracks completion.",
      },
      {
        title: "Wait time communication",
        desc: "Automated WhatsApp updates on estimated wait times. Patients can join a virtual queue before arriving.",
      },
      {
        title: "Seasonal campaign management",
        desc: "Flu shot campaigns, back-to-school physicals, and seasonal wellness campaigns with targeted outreach.",
      },
      {
        title: "Multi-site operational visibility",
        desc: "Real-time dashboards across all urgent care locations. See patient volume, wait times, and staff utilization.",
      },
    ],
    workflows: [
      { step: "Patient searches 'urgent care near me' at 9 PM", detail: "AI Agent responds instantly via web chat or WhatsApp" },
      { step: "Urgency qualified and visit booked", detail: "Directs to nearest open location or schedules morning visit" },
      { step: "Same-day visit completed", detail: "Patient details captured, treatment recorded in EMR" },
      { step: "48-hour follow-up sent", detail: "How are you feeling? Need a follow-up? Here's a link to book." },
      { step: "Ongoing relationship built", detail: "Flu shot reminders, wellness checks, and seasonal campaigns" },
    ],
    resultHeading: "What urgent care centers see with Zavis",
    results: [
      { metric: "35% walk-in to returning patient conversion", description: "automated follow-ups build ongoing relationships" },
      { metric: "24/7 patient response", description: "AI handles after-hours inquiries when competitors are closed" },
      { metric: "Referral loop closed", description: "PCP follow-up scheduling automated and tracked" },
      { metric: "Multi-site visibility", description: "real-time operations dashboard across all locations" },
    ],
    ctaHeading: "Ready to build patient loyalty at your urgent care?",
    ctaDescription: "See how Zavis converts walk-ins into lifelong patients.",
  },

  "mental-health": {
    slug: "mental-health",
    name: "Mental Health",
    icon: Brain,
    badge: "Zavis for Mental Health",
    heroTitle: "Sensitive, timely communication for",
    heroAccent: "every patient journey",
    heroDescription:
      "Handle intake, recurring sessions, medication check-ins, and crisis protocols with the care and privacy your patients deserve.",
    painPoints: [
      {
        title: "Intake processes are slow and impersonal",
        desc: "New patients wait days for a callback. Sensitive intake information gets lost across phone, email, and voicemail.",
      },
      {
        title: "Recurring session management is manual",
        desc: "Therapists juggle weekly/biweekly scheduling, cancellations, and rescheduling — often through personal texts.",
      },
      {
        title: "Medication check-in gaps",
        desc: "Psychiatry patients need regular medication reviews. Without proactive outreach, patients miss critical check-ins.",
      },
      {
        title: "Crisis communication lacks protocol",
        desc: "When a patient reaches out in crisis, there's no structured escalation path to ensure immediate response.",
      },
    ],
    features: [
      {
        title: "Sensitive intake automation",
        desc: "AI Agent handles initial outreach with empathetic, configurable language. Collects concerns, insurance, and preferences privately.",
      },
      {
        title: "Recurring session management",
        desc: "Set up weekly, biweekly, or monthly recurring appointments. Automated reminders, easy rescheduling, and gap-fill when cancellations occur.",
      },
      {
        title: "Medication review scheduling",
        desc: "Automated prompts for psychiatry patients due for medication reviews. Track adherence and schedule follow-ups.",
      },
      {
        title: "Crisis escalation protocols",
        desc: "Flagged keywords trigger immediate escalation to available clinical staff with full patient context and history.",
      },
      {
        title: "Consent-first communication",
        desc: "Every message respects patient preferences. Opt-in tracking, quiet hours, and configurable communication boundaries.",
      },
      {
        title: "Therapist-patient matching",
        desc: "AI helps match new patients to the right therapist based on specialization, availability, and patient preferences.",
      },
    ],
    workflows: [
      { step: "New patient reaches out about anxiety", detail: "AI responds with empathetic intake, collects key information privately" },
      { step: "Matched with appropriate therapist", detail: "Based on specialization, availability, insurance, and preferences" },
      { step: "First session booked", detail: "WhatsApp confirmation with what to expect and intake forms" },
      { step: "Recurring sessions set up", detail: "Weekly/biweekly cadence with automated reminders" },
      { step: "Ongoing care management", detail: "Medication reviews, progress check-ins, crisis protocols active" },
    ],
    resultHeading: "What mental health practices see with Zavis",
    results: [
      { metric: "50% faster intake to first session", description: "AI handles intake immediately, no callback wait" },
      { metric: "92% session attendance rate", description: "automated reminders with easy reschedule reduce no-shows" },
      { metric: "Crisis response under 2 minutes", description: "escalation protocols ensure immediate clinical attention" },
      { metric: "Medication review compliance up 60%", description: "proactive scheduling keeps patients on track" },
    ],
    ctaHeading: "Ready to improve your mental health practice operations?",
    ctaDescription: "See how Zavis handles sensitive patient communication with care and efficiency.",
  },

  veterinary: {
    slug: "veterinary",
    name: "Veterinary",
    icon: PawPrint,
    badge: "Zavis for Veterinary",
    heroTitle: "Keep every pet healthy with",
    heroAccent: "proactive care automation",
    heroDescription:
      "Vaccination reminders, wellness visit scheduling, multi-pet household management, and post-surgery follow-ups — all automated through WhatsApp.",
    painPoints: [
      {
        title: "Vaccination schedule compliance is low",
        desc: "Pet owners forget annual vaccinations and boosters. Manual reminders are time-consuming and inconsistent.",
      },
      {
        title: "Multi-pet households are hard to manage",
        desc: "Families with multiple pets need coordinated scheduling. Your system treats each pet independently.",
      },
      {
        title: "Post-surgery follow-up is inconsistent",
        desc: "Spay/neuter and dental patients need specific post-op care. Instructions get lost and complications go unreported.",
      },
      {
        title: "Boarding and grooming coordination gaps",
        desc: "Service add-ons like boarding and grooming require different scheduling logic that doesn't fit your appointment system.",
      },
    ],
    features: [
      {
        title: "Vaccination schedule automation",
        desc: "Automated reminders for every vaccine due date. Pet owners get WhatsApp messages with one-tap booking for their pet's shots.",
      },
      {
        title: "Multi-pet household management",
        desc: "Link multiple pets to one owner profile. Coordinate appointments, send combined reminders, and manage family scheduling.",
      },
      {
        title: "Post-surgery care sequences",
        desc: "Automated post-op instructions, medication reminders, and recovery check-ins specific to each procedure type.",
      },
      {
        title: "Wellness plan campaigns",
        desc: "Annual wellness packages, dental cleanings, and senior pet screenings promoted through targeted WhatsApp campaigns.",
      },
      {
        title: "AI-powered pet parent communication",
        desc: "AI Agent answers common questions about symptoms, diet, and medications — escalating medical concerns to the vet team.",
      },
      {
        title: "Boarding and grooming booking",
        desc: "Integrated scheduling for all service types. Pet owners book vet visits, grooming, and boarding from one conversation.",
      },
    ],
    workflows: [
      { step: "Vaccination due date approaching", detail: "WhatsApp reminder sent to pet owner with booking link" },
      { step: "Pet owner books for Max and Bella", detail: "Multi-pet scheduling coordinates both appointments together" },
      { step: "Visit completed, vaccinations recorded", detail: "EMR updated, next due dates calculated automatically" },
      { step: "Post-visit care instructions sent", detail: "Procedure-specific guidance and medication reminders" },
      { step: "Annual wellness campaign", detail: "Personalized outreach for senior screenings and dental cleanings" },
    ],
    resultHeading: "What veterinary practices see with Zavis",
    results: [
      { metric: "85% vaccination compliance", description: "up from 45% with automated WhatsApp reminders" },
      { metric: "Multi-pet bookings streamlined", description: "families book all pets in one conversation" },
      { metric: "Post-surgery complications reduced", description: "structured follow-up catches issues early" },
      { metric: "Wellness revenue up 40%", description: "targeted campaigns drive preventive care adoption" },
    ],
    ctaHeading: "Ready to grow your veterinary practice?",
    ctaDescription: "See how Zavis keeps pet parents engaged and pets healthy.",
  },
};

export const specialtyList = Object.values(specialties);
