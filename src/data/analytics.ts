import {
  MessageSquare,
  Bot,
  Activity,
  Users,
  Megaphone,
  Target,
  TrendingUp,
  BarChart3,
} from "lucide-react";

export const reportCategories = [
  {
    icon: MessageSquare,
    title: "Conversation Reports",
    desc: "Volume trends, traffic heatmaps, payment-link clicks, and engagement patterns. Identify inefficiencies early and keep every patient moving toward a booking.",
    bgColor: "bg-[#006828]/10",
    textColor: "text-[#006828]",
  },
  {
    icon: Bot,
    title: "AI Agent Analytics",
    desc: "Resolution rate, handoff rate, bookings created, and campaign tracking. See exactly how much AI saves your team in hours and in revenue.",
    bgColor: "bg-[#006828]/10",
    textColor: "text-[#006828]",
  },
  {
    icon: Activity,
    title: "Engagement Metrics",
    desc: "Conversations, messages, response times, booking conversion, and resolution speeds. The numbers that show whether patients are getting served and moving to appointments.",
    bgColor: "bg-[#006828]/10",
    textColor: "text-[#006828]",
  },
  {
    icon: Users,
    title: "Team & Experience Metrics",
    desc: "Agent productivity, SLA tracking, CSAT/NPS, and wait times. Make every staff hour count and track the patient experience that drives retention.",
    bgColor: "bg-[#006828]/10",
    textColor: "text-[#006828]",
  },
];

export const appointmentMetrics = [
  "Totals and conversion: total appointments, confirmed rate, cancelled rate, and no-show rate. See your scheduling health at a glance.",
  "Trends over time: daily and weekly appointment volume and peaks. Plan staffing to match demand with precision.",
  "Status distribution: booked vs arrived vs completed vs cancelled vs no-show. Spot leakage patterns and address them fast.",
  "Doctor occupancy heatmap: hour-by-hour load to spot bottlenecks and idle capacity. Fill gaps and recover revenue.",
  "Peak hour and peak day analysis: identify demand spikes for staffing and scheduling. Reduce overtime costs with data.",
  "Leakage tracking: cancellations and no-shows by source, service, and doctor. Pinpoint where revenue is lost and fix it.",
  "Filters: this month, this year, or custom range, plus branch, doctor, department, and service.",
];

export const adsToRevenue = [
  {
    icon: Megaphone,
    title: "Connect Ad Platforms",
    desc: "Google Ads, Meta, LinkedIn, TikTok, and Snapchat lead forms plus Click-to-WhatsApp (CTWA) auto-ingested. No manual stitching required.",
  },
  {
    icon: Target,
    title: "Full Attribution",
    desc: "Every lead tagged with UTM, campaign, ad set, keyword, GCLID/FBCLID preserved end to end. Complete visibility into what drives bookings.",
  },
  {
    icon: TrendingUp,
    title: "Funnel View",
    desc: "Click → lead → qualified → booking → revenue: see exactly where patients drop off and convert. Optimize ad spend with full funnel visibility.",
  },
  {
    icon: BarChart3,
    title: "Campaign ROI",
    desc: "Calculate cost-per-lead, cost-per-booking, and ROAS for every campaign. Gain complete attribution visibility from first click to collected revenue.",
  },
];

export const mockStats = [
  { label: "Total Appointments", value: "12,847", change: "+18.3%" },
  { label: "Confirmed Rate", value: "87.4%", change: "+4.2%" },
  { label: "No-Show Rate", value: "6.1%", change: "-2.8%" },
  { label: "Avg. Revenue / Visit", value: "AED 485", change: "+12.1%" },
];
