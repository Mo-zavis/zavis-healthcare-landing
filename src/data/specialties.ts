import {
  Eye,
  Droplets,
  Bone,
  Ear,
  Clock,
  Brain,
  PawPrint,
  Home,
  Sparkles,
  HeartPulse,
  type LucideIcon,
} from "lucide-react";

export interface SpecialtyFeature {
  label: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  align: "left" | "right";
}

export interface SpecialtyData {
  slug: string;
  name: string;
  icon: LucideIcon;
  badge: string;
  heroTitle: string;
  heroAccent: string;
  heroDescription: string;
  heroImage: string;
  featureHeading: string;
  featureAccent: string;
  features: SpecialtyFeature[];
  resultBarText: string;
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
      "From acne inquiries to cosmetic consultations, Zavis captures every lead across WhatsApp, Instagram, and web, qualifies with AI, and books directly into your EMR.",
    heroImage: "/assets/dermatology-hero.png",
    featureHeading: "Everything your dermatology practice needs to",
    featureAccent: "grow",
    features: [
      {
        label: "Omnichannel Patient Inbox",
        title: "Every Inquiry in One Thread",
        subtitle: "Instagram DMs, WhatsApp, and calls unified",
        description:
          "Patients reach out on Instagram for cosmetic queries, WhatsApp for follow-ups, and phone for emergencies. Zavis captures every inquiry into a single timeline with full context, so your team never loses a lead.",
        image: "/assets/dermatology-1.png",
        align: "right",
      },
      {
        label: "AI Triage & Qualification",
        title: "Qualify Skin Consults Instantly",
        subtitle: "AI handles initial assessment and routing",
        description:
          "AI Agents ask about skin concerns, treatment history, and preferences, then route to the right dermatologist with pre-qualified details. Your staff focuses on complex cases while AI handles volume.",
        image: "/assets/dermatology-2.png",
        align: "left",
      },
      {
        label: "Smart Booking & Recall",
        title: "Fill Chairs with Automated Scheduling",
        subtitle: "Live EMR slots, one-click confirmation, series recall",
        description:
          "Live EMR slots for specific procedures and doctors. Patients pick their preferred time, confirm in one tap, and get WhatsApp reminders. Automated recall for chemical peels, laser sessions, and follow-ups.",
        image: "/assets/dermatology-3.png",
        align: "right",
      },
      {
        label: "Revenue Attribution",
        title: "Track Every Campaign to Revenue",
        subtitle: "From Instagram ad to collected payment",
        description:
          "Track every Instagram ad, Google campaign, and influencer referral from click to booked appointment to collected revenue. Know your real CAC, ROAS, and conversion rates by procedure and doctor.",
        image: "/assets/dermatology-4.png",
        align: "left",
      },
    ],
    resultBarText:
      "Result: Your dermatology practice captures every lead, books more consultations, keeps patients on their treatment plans, and grows cosmetic revenue with less manual work from your front desk.",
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
      "Automate annual exam reminders, contact lens reorders, and follow-ups so your optometry practice stays booked year-round.",
    heroImage: "/assets/optometry-hero.png",
    featureHeading: "Everything your optometry practice needs to",
    featureAccent: "grow",
    features: [
      {
        label: "Automated Annual Recall",
        title: "Never Miss an Annual Exam",
        subtitle: "Proactive WhatsApp reminders with one-tap booking",
        description:
          "Zavis identifies patients due for exams based on their last visit date and sends automated WhatsApp reminders with one-tap booking links. Recall rates jump from 40% to 85%.",
        image: "/assets/optometry-1.png",
        align: "right",
      },
      {
        label: "Smart Scheduling",
        title: "Book Every Exam Type Correctly",
        subtitle: "Equipment-aware slot management",
        description:
          "Different slot durations and equipment requirements handled automatically. Comprehensive exams, contact fittings, pediatric screenings, and quick checks all book correctly without conflicts.",
        image: "/assets/optometry-2.png",
        align: "left",
      },
      {
        label: "Contact Lens Management",
        title: "Proactive Reorder Reminders",
        subtitle: "Catch patients before they lapse",
        description:
          "Automated outreach when a patient's lens supply is running low. Direct booking for fitting or pickup keeps patients with your practice instead of ordering elsewhere.",
        image: "/assets/optometry-3.png",
        align: "right",
      },
      {
        label: "Patient Lifecycle Tracking",
        title: "From First Exam to Lifetime Care",
        subtitle: "Complete optometry patient journey in one timeline",
        description:
          "Every patient has a complete profile including exam history, prescriptions, lens preferences, and insurance details. Automated post-exam follow-ups, prescription notifications, and next annual reminder scheduled.",
        image: "/assets/optometry-4.png",
        align: "left",
      },
    ],
    resultBarText:
      "Result: Your optometry practice stays fully booked year-round with automated recall, eliminates scheduling conflicts, and builds lasting patient relationships without manual calling.",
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
      "Manage multi-visit treatment plans, surgical prep communications, and post-op follow-ups, all from one platform connected to your EMR.",
    heroImage: "/assets/orthopedics-hero.png",
    featureHeading: "Everything your orthopedic practice needs to",
    featureAccent: "grow",
    features: [
      {
        label: "Multi-Visit Journey Management",
        title: "Track from Consult to Full Recovery",
        subtitle: "One timeline across every department",
        description:
          "Track patients across consultation, imaging, surgical prep, procedure, and recovery, all in one timeline. Coordinators see the complete journey without switching between systems.",
        image: "/assets/orthopedics-1.png",
        align: "right",
      },
      {
        label: "Surgical Prep Automation",
        title: "Pre-Op Compliance Made Easy",
        subtitle: "Automated instructions, labs, and clearances",
        description:
          "Automated pre-op instruction delivery, lab work reminders, clearance follow-ups, and day-of surgery communication. Patients arrive prepared, procedures stay on schedule.",
        image: "/assets/orthopedics-2.png",
        align: "left",
      },
      {
        label: "PT & Rehab Scheduling",
        title: "Keep Patients on Their Rehab Plan",
        subtitle: "Series booking with automated reminders",
        description:
          "Book physical therapy series directly in your EMR. Automated WhatsApp reminders keep patients on their rehab schedule. Missed sessions drop by 40%.",
        image: "/assets/orthopedics-3.png",
        align: "right",
      },
      {
        label: "Instant Lead Response",
        title: "Respond to Injury Inquiries in Seconds",
        subtitle: "AI qualifies urgency and books consults instantly",
        description:
          "Sports injury patients and joint replacement candidates expect fast responses. AI Agent responds within seconds, qualifies the case, and books the first available consult.",
        image: "/assets/orthopedics-4.png",
        align: "left",
      },
    ],
    resultBarText:
      "Result: Your orthopedic practice delivers seamless patient journeys from first inquiry through full recovery, with automated prep, fewer missed PT sessions, and faster lead conversion.",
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
      "From allergy season spikes to hearing evaluations and surgical follow-ups, Zavis automates patient communication and keeps your ENT practice running smoothly.",
    heroImage: "/assets/ent-hero.png",
    featureHeading: "Everything your ENT practice needs to",
    featureAccent: "grow",
    features: [
      {
        label: "Surge Capacity with AI",
        title: "Handle Seasonal Spikes Effortlessly",
        subtitle: "AI absorbs volume so your staff doesn't burn out",
        description:
          "Allergy season, cold/flu waves, and back-to-school periods create unpredictable surges. AI Agents qualify allergies vs. infections, book the right appointment type, and route urgent cases to staff.",
        image: "/assets/ent-1.png",
        align: "right",
      },
      {
        label: "Specialized Scheduling",
        title: "Equipment-Aware Booking",
        subtitle: "Audiometry rooms and tools always available",
        description:
          "Hearing evaluations require specific equipment, room availability, and time slots. Equipment-aware scheduling ensures audiometry rooms and tools are booked correctly without conflicts.",
        image: "/assets/ent-2.png",
        align: "left",
      },
      {
        label: "Post-Surgical Care",
        title: "Structured Follow-Up Sequences",
        subtitle: "Procedure-specific check-ins and reminders",
        description:
          "Tonsillectomy day 3/7/14 check-ins, sinus surgery irrigation reminders, and septoplasty recovery tracking all run automatically with structured follow-up sequences for every procedure type.",
        image: "/assets/ent-3.png",
        align: "right",
      },
      {
        label: "Allergy Shot Series",
        title: "Keep Immunotherapy on Track",
        subtitle: "Automated reminders for every injection",
        description:
          "Immunotherapy patients need regular injections on a strict schedule. Automated reminders track injection schedule adherence and send alerts for missed doses. Completion rates hit 90%.",
        image: "/assets/ent-4.png",
        align: "left",
      },
    ],
    resultBarText:
      "Result: Your ENT practice handles seasonal surges without extra staff, eliminates scheduling conflicts for specialized equipment, and ensures every surgical patient gets structured post-op care.",
    resultHeading: "What ENT practices see with Zavis",
    results: [
      { metric: "Handle 3x call volume during peak", description: "AI absorbs seasonal surges without additional staff" },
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
      "Capture every urgent care visit, follow up automatically, and build lasting patient relationships by turning one-time visits into ongoing care.",
    heroImage: "/assets/urgent-care-hero.png",
    featureHeading: "Everything your urgent care center needs to",
    featureAccent: "grow",
    features: [
      {
        label: "24/7 AI-Powered Triage",
        title: "Respond Instantly, Even After Hours",
        subtitle: "AI qualifies urgency and books visits around the clock",
        description:
          "Patients search for urgent care at night and weekends. AI Agent responds instantly via web chat or WhatsApp, qualifies urgency, and either books a visit or directs to ER for emergencies.",
        image: "/assets/urgent-care-1.png",
        align: "right",
      },
      {
        label: "Walk-In Conversion",
        title: "Turn One-Time Visits into Ongoing Care",
        subtitle: "Automated follow-up builds lasting relationships",
        description:
          "Every walk-in patient gets captured in Zavis. Automated 48-hour follow-up confirms they're feeling better and offers ongoing care, converting 35% of walk-ins into returning patients.",
        image: "/assets/urgent-care-2.png",
        align: "left",
      },
      {
        label: "Wait Time Communication",
        title: "Proactive Patient Updates",
        subtitle: "Virtual queue and real-time wait estimates",
        description:
          "Automated WhatsApp updates on estimated wait times. Patients can join a virtual queue before arriving, reducing lobby congestion and improving satisfaction scores.",
        image: "/assets/urgent-care-3.png",
        align: "right",
      },
      {
        label: "Multi-Site Operations",
        title: "Real-Time Visibility Across Locations",
        subtitle: "Unified dashboard for all your centers",
        description:
          "Real-time dashboards across all urgent care locations. See patient volume, wait times, staff utilization, and campaign performance, with seasonal flu shot and wellness campaigns built in.",
        image: "/assets/urgent-care-4.png",
        align: "left",
      },
    ],
    resultBarText:
      "Result: Your urgent care centers respond 24/7, convert walk-ins into loyal patients, reduce wait-time complaints, and gain full operational visibility across every location.",
    resultHeading: "What urgent care centers see with Zavis",
    results: [
      { metric: "35% walk-in to returning patient", description: "automated follow-ups build ongoing relationships" },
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
    heroImage: "/assets/mental-health-hero.png",
    featureHeading: "Everything your mental health practice needs to",
    featureAccent: "grow",
    features: [
      {
        label: "Sensitive Intake Automation",
        title: "Empathetic First Contact",
        subtitle: "AI handles outreach with configurable, caring language",
        description:
          "AI Agent handles initial outreach with empathetic, configurable language. Collects concerns, insurance, and preferences privately, then matches patients to the right therapist based on specialization and availability.",
        image: "/assets/mental-health-1.png",
        align: "right",
      },
      {
        label: "Recurring Session Management",
        title: "Automated Session Scheduling",
        subtitle: "Weekly, biweekly, or monthly, with gap-fill",
        description:
          "Set up recurring appointments at any cadence. Automated reminders, easy rescheduling, and gap-fill when cancellations occur, keeping your calendar full and patients on track.",
        image: "/assets/mental-health-2.png",
        align: "left",
      },
      {
        label: "Crisis Escalation Protocols",
        title: "Immediate Response When It Matters",
        subtitle: "Flagged keywords trigger instant clinical escalation",
        description:
          "Flagged keywords trigger immediate escalation to available clinical staff with full patient context and history. Crisis response times drop to under 2 minutes.",
        image: "/assets/mental-health-3.png",
        align: "right",
      },
      {
        label: "Medication Review Management",
        title: "Proactive Psychiatry Follow-Up",
        subtitle: "Automated prompts for medication check-ins",
        description:
          "Automated prompts for psychiatry patients due for medication reviews. Track adherence and schedule follow-ups. Medication review compliance increases by 60%.",
        image: "/assets/mental-health-4.png",
        align: "left",
      },
    ],
    resultBarText:
      "Result: Your mental health practice responds faster, keeps patients consistently engaged in their care, handles crises with structured protocols, and maintains medication compliance, all with consent-first communication.",
    resultHeading: "What mental health practices see with Zavis",
    results: [
      { metric: "50% faster intake to first session", description: "AI handles intake immediately, no callback wait" },
      { metric: "92% session attendance rate", description: "automated reminders with easy reschedule reduce no-shows" },
      { metric: "Crisis response under 2 minutes", description: "escalation protocols ensure immediate clinical attention" },
      { metric: "Medication review compliance up 60%", description: "proactive scheduling keeps patients on track" },
    ],
    ctaHeading: "Ready to improve your mental health practice?",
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
      "Vaccination reminders, wellness visit scheduling, multi-pet household management, and post-surgery follow-ups, all automated through WhatsApp.",
    heroImage: "/assets/veterinary-hero.png",
    featureHeading: "Everything your veterinary practice needs to",
    featureAccent: "grow",
    features: [
      {
        label: "Vaccination Automation",
        title: "Never Miss a Shot",
        subtitle: "Automated reminders for every vaccine due date",
        description:
          "Automated reminders for every vaccine due date. Pet owners get WhatsApp messages with one-tap booking for their pet's shots. Vaccination compliance jumps from 45% to 85%.",
        image: "/assets/veterinary-1.png",
        align: "right",
      },
      {
        label: "Multi-Pet Management",
        title: "Coordinate Household Scheduling",
        subtitle: "Link multiple pets to one owner profile",
        description:
          "Link multiple pets to one owner profile. Coordinate appointments, send combined reminders, and manage family scheduling. Families book all pets in one conversation.",
        image: "/assets/veterinary-2.png",
        align: "left",
      },
      {
        label: "Post-Surgery Care",
        title: "Structured Recovery Follow-Up",
        subtitle: "Procedure-specific instructions and check-ins",
        description:
          "Automated post-op instructions, medication reminders, and recovery check-ins specific to each procedure type. Spay/neuter, dental, and orthopedic procedures all get structured follow-up that catches complications early.",
        image: "/assets/veterinary-3.png",
        align: "right",
      },
      {
        label: "Wellness Campaigns",
        title: "Drive Preventive Care Adoption",
        subtitle: "Targeted outreach for wellness packages",
        description:
          "Annual wellness packages, dental cleanings, and senior pet screenings promoted through targeted WhatsApp campaigns. AI Agent answers common questions about symptoms and diet, escalating medical concerns to vets.",
        image: "/assets/veterinary-4.png",
        align: "left",
      },
    ],
    resultBarText:
      "Result: Your veterinary practice keeps pets healthy with proactive vaccination reminders, coordinates multi-pet households effortlessly, and catches post-surgery complications early, all while growing preventive care revenue.",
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

  homecare: {
    slug: "homecare",
    name: "Homecare",
    icon: Home,
    badge: "Zavis for Homecare",
    heroTitle: "Coordinate home visits without the",
    heroAccent: "scheduling chaos",
    heroDescription:
      "Your clinicians are on the road. Your coordinators are on the phone. Zavis connects them with automated visit scheduling, real-time route updates, and patient follow-ups that run without manual effort.",
    heroImage: "/assets/homecare-hero.png",
    featureHeading: "Everything your homecare operation needs to",
    featureAccent: "scale",
    features: [
      {
        label: "Visit Scheduling & Coordination",
        title: "Fill Every Clinician's Schedule Without Phone Tag",
        subtitle: "Live availability, automated confirmations, route-aware booking",
        description:
          "Coordinators see real-time clinician availability and book home visits directly. Automated WhatsApp confirmations go to patients with visit time, clinician name, and what to prepare. No callbacks, no phone tag, just more visits per day and fewer gaps.",
        image: "/assets/homecare-1.png",
        align: "right",
      },
      {
        label: "Patient & Caregiver Communication",
        title: "Keep Families Informed Without Extra Staff",
        subtitle: "Automated updates to patients and their caregivers",
        description:
          "Visit reminders, clinician arrival notifications, and post-visit care instructions are all sent automatically via WhatsApp to both the patient and their designated caregiver. Families feel informed; your team doesn't spend hours on update calls.",
        image: "/assets/homecare-2.png",
        align: "left",
      },
      {
        label: "Post-Visit Follow-Up",
        title: "Every Visit Leads to Better Outcomes",
        subtitle: "Automated care check-ins and satisfaction surveys",
        description:
          "Automated post-visit check-ins assess patient status, collect feedback, and flag issues for clinical review. Medication reminders and next-visit scheduling run without coordinator involvement, leading to better outcomes and lower readmission risk.",
        image: "/assets/homecare-3.png",
        align: "right",
      },
      {
        label: "Multi-Branch Operations",
        title: "Visibility Across Every Location and Team",
        subtitle: "One dashboard for all regions, clinicians, and patients",
        description:
          "Real-time dashboards show visit volume, clinician utilization, patient satisfaction, and scheduling gaps across all branches. Spot inefficiencies fast, reduce idle time, optimize routes, and fill more visits per day.",
        image: "/assets/homecare-4.png",
        align: "left",
      },
    ],
    resultBarText:
      "Result: Your homecare operation schedules more visits per clinician, keeps families informed without extra staff, and catches post-visit issues early, all from one platform.",
    resultHeading: "What homecare providers see with Zavis",
    results: [
      { metric: "More visits per clinician per day", description: "automated scheduling eliminates phone tag and gaps" },
      { metric: "Families informed automatically", description: "visit updates and care instructions sent without coordinator calls" },
      { metric: "Post-visit issues caught early", description: "automated check-ins flag problems before they escalate" },
      { metric: "Full operational visibility", description: "one dashboard across all branches, clinicians, and patients" },
    ],
    ctaHeading: "Ready to scale your homecare operations?",
    ctaDescription: "See how Zavis helps homecare providers fill schedules, keep families informed, and improve outcomes.",
  },

  aesthetic: {
    slug: "aesthetic",
    name: "Aesthetic",
    icon: Sparkles,
    badge: "Zavis for Aesthetic Clinics",
    heroTitle: "Turn cosmetic inquiries into",
    heroAccent: "booked treatments",
    heroDescription:
      "Instagram DMs, WhatsApp consultations, and website inquiries all demand instant responses. Zavis captures every lead, qualifies with AI, and books treatments before competitors can reply.",
    heroImage: "/assets/aesthetic-hero.png",
    featureHeading: "Everything your aesthetic clinic needs to",
    featureAccent: "grow revenue",
    features: [
      {
        label: "Instagram & Social Lead Capture",
        title: "Every DM Is a Revenue Opportunity",
        subtitle: "Instagram, WhatsApp, TikTok leads captured instantly",
        description:
          "Aesthetic patients discover you on Instagram and TikTok. Zavis captures every DM, comment inquiry, and ad click into a single timeline. AI responds instantly, before the lead goes cold and before they message a competitor. One inbox captures every social media lead in a single timeline.",
        image: "/assets/aesthetic-1.png",
        align: "right",
      },
      {
        label: "AI Consultation Qualification",
        title: "Qualify Cosmetic Leads Without Wasting Staff Time",
        subtitle: "AI collects concerns, preferences, and budget so staff handle consults",
        description:
          "AI Agent asks about treatment interest, skin concerns, budget range, and preferred times. Pre-qualified leads reach your consultants with full context, so your team spends time on consultations, not triage. 60 to 90% of initial inquiries handled without staff.",
        image: "/assets/aesthetic-2.png",
        align: "left",
      },
      {
        label: "Treatment Series & Recall",
        title: "Patients Who Start Treatments Should Finish Them",
        subtitle: "Automated series scheduling and recall for multi-session treatments",
        description:
          "Botox top-ups, laser hair removal series, chemical peel schedules, and filler touch-ups all stay on track with automated WhatsApp reminders. Series completion drives revenue; dropoffs cost you. Automated reminders ensure patients complete their full treatment series.",
        image: "/assets/aesthetic-3.png",
        align: "right",
      },
      {
        label: "Campaign & Promotion ROI",
        title: "Know Which Promotions Actually Drive Revenue",
        subtitle: "Full attribution from social ad to treatment payment",
        description:
          "Track every Instagram ad, influencer referral, and seasonal promotion from click to booked treatment to collected payment. Know your CAC and ROAS by treatment type. See exactly which campaigns drive revenue and double down on the ones that do.",
        image: "/assets/aesthetic-4.png",
        align: "left",
      },
    ],
    resultBarText:
      "Result: Your aesthetic clinic captures every social media lead, qualifies instantly with AI, keeps patients on their treatment plans, and knows exactly which campaigns drive revenue, with less manual effort from your team.",
    resultHeading: "What aesthetic clinics see with Zavis",
    results: [
      { metric: "3x more leads converted", description: "instant AI response on Instagram and WhatsApp before leads go cold" },
      { metric: "Treatment series completion up 60%", description: "automated recall keeps patients on their multi-session plans" },
      { metric: "Staff time on triage cut by 70%", description: "AI qualifies cosmetic leads before they reach your consultants" },
      { metric: "Full promotion ROI visibility", description: "every campaign tracked from social ad to collected payment" },
    ],
    ctaHeading: "Ready to grow your aesthetic practice?",
    ctaDescription: "See how Zavis turns social media interest into booked treatments and measurable revenue.",
  },

  "longevity-wellness": {
    slug: "longevity-wellness",
    name: "Longevity & Wellness",
    icon: HeartPulse,
    badge: "Zavis for Longevity & Wellness",
    heroTitle: "Build lifetime patient relationships with",
    heroAccent: "proactive engagement",
    heroDescription:
      "Longevity patients invest in ongoing health, not one-time visits. Zavis automates wellness program enrollment, recurring check-ins, and personalized outreach that keeps high-value patients engaged for years.",
    heroImage: "/assets/longevity-wellness-hero.png",
    featureHeading: "Everything your longevity practice needs to",
    featureAccent: "retain and grow",
    features: [
      {
        label: "Wellness Program Management",
        title: "Enrollment to Completion, Fully Automated",
        subtitle: "Multi-session packages tracked with automated reminders",
        description:
          "IV therapy series, hormone optimization cycles, and executive health packages are all tracked by Zavis. Enrollment, session scheduling, and reminders run automatically. Patients complete their programs; your revenue per patient climbs. No coordinator follow-up calls needed.",
        image: "/assets/longevity-wellness-1.png",
        align: "right",
      },
      {
        label: "Proactive Health Check-Ins",
        title: "Patients Who Feel Looked After Come Back",
        subtitle: "Automated wellness check-ins between visits",
        description:
          "Post-treatment status checks, supplement adherence reminders, and quarterly wellness prompts are all automated via WhatsApp. Patients feel like they have a dedicated health concierge. Your team doesn't add headcount to deliver premium-feeling care.",
        image: "/assets/longevity-wellness-2.png",
        align: "left",
      },
      {
        label: "High-Value Patient Segmentation",
        title: "Your Best Patients Deserve Your Best Attention",
        subtitle: "Segment by program, spend, and engagement level",
        description:
          "Identify your highest-value patients by lifetime spend, program enrollment, and engagement frequency. Targeted outreach for new services, exclusive packages, and VIP experiences delivers personalized communication that drives retention and upsell revenue.",
        image: "/assets/longevity-wellness-3.png",
        align: "right",
      },
      {
        label: "Membership & Subscription Tracking",
        title: "Recurring Revenue, Automatically Managed",
        subtitle: "Renewal reminders, payment collection, and churn prevention",
        description:
          "Monthly wellness memberships and annual packages tracked with automated renewal reminders, in-chat payment collection, and churn-risk alerts. Patients who might lapse get proactive outreach. Retention goes up and revenue stays predictable.",
        image: "/assets/longevity-wellness-4.png",
        align: "left",
      },
    ],
    resultBarText:
      "Result: Your longevity practice builds lasting patient relationships with automated wellness programs, proactive check-ins, and personalized outreach, driving higher lifetime value with less manual effort.",
    resultHeading: "What longevity & wellness practices see with Zavis",
    results: [
      { metric: "Program completion rates up 55%", description: "automated scheduling and reminders keep patients on track" },
      { metric: "Patient lifetime value increased", description: "proactive engagement drives repeat visits and upsell opportunities" },
      { metric: "Membership churn reduced", description: "renewal reminders and churn-risk alerts prevent lapses" },
      { metric: "Premium experience, no extra staff", description: "automated wellness check-ins deliver concierge-level care" },
    ],
    ctaHeading: "Ready to build lifetime patient relationships?",
    ctaDescription: "See how Zavis helps longevity and wellness practices retain high-value patients and grow recurring revenue.",
  },
};

export const specialtyList = Object.values(specialties);
