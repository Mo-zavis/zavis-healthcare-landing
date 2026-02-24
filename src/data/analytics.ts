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
    desc: "Volume trends, traffic heatmaps, payment-link clicks, and engagement patterns.",
    bgColor: "bg-[#006828]/10",
    textColor: "text-[#006828]",
  },
  {
    icon: Bot,
    title: "AI Agent Analytics",
    desc: "Resolution rate, handoff rate, bookings created, and ad campaign tracking.",
    bgColor: "bg-[#006828]/10",
    textColor: "text-[#006828]",
  },
  {
    icon: Activity,
    title: "Engagement Metrics",
    desc: "Conversations, messages, response times, booking conversion, and resolution speeds.",
    bgColor: "bg-[#006828]/10",
    textColor: "text-[#006828]",
  },
  {
    icon: Users,
    title: "Team & Experience Metrics",
    desc: "Agent productivity, SLA tracking, CSAT/NPS, and wait times.",
    bgColor: "bg-[#006828]/10",
    textColor: "text-[#006828]",
  },
];

export const appointmentMetrics = [
  "Totals + conversion: total appointments, confirmed rate, cancelled rate, no-show rate",
  "Trends over time: daily/weekly appointment volume and peaks",
  "Status distribution: booked vs arrived vs completed vs cancelled vs no-show",
  "Doctor occupancy heatmap: hour-by-hour load to spot bottlenecks and idle capacity",
  "Peak hour + peak day: identify demand spikes for staffing and scheduling",
  "Leakage tracking: cancellations + no-shows by source, service, and doctor",
  "Filters: this month / this year / custom range, plus branch, doctor, department, service",
];

export const adsToRevenue = [
  {
    icon: Megaphone,
    title: "Connect Ad Platforms",
    desc: "Google Ads, Meta, LinkedIn, TikTok, Snapchat lead forms + Click-to-WhatsApp (CTWA) auto-ingested",
  },
  {
    icon: Target,
    title: "Full Attribution",
    desc: "Every lead tagged with UTM, campaign, ad set, keyword, GCLID/FBCLID preserved end to end",
  },
  {
    icon: TrendingUp,
    title: "Funnel View",
    desc: "Click \u2192 lead \u2192 qualified \u2192 booking \u2192 revenue: see exactly where patients drop off and convert",
  },
  {
    icon: BarChart3,
    title: "Campaign ROI",
    desc: "Calculate cost-per-lead, cost-per-booking, and ROAS for every campaign with revenue attribution",
  },
];

export const mockStats = [
  { label: "Total Appointments", value: "12,847", change: "+18.3%" },
  { label: "Confirmed Rate", value: "87.4%", change: "+4.2%" },
  { label: "No-Show Rate", value: "6.1%", change: "-2.8%" },
  { label: "Avg. Revenue / Visit", value: "AED 485", change: "+12.1%" },
];
