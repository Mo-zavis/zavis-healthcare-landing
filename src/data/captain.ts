import {
  MessageSquareText,
  FileText,
  FlaskConical,
  Inbox,
  Settings2,
  Sparkles,
  BookOpen,
  Brain,
  Shield,
  Languages,
} from "lucide-react";

export const captainFeatures = [
  {
    icon: MessageSquareText,
    title: "FAQ Knowledge Base",
    desc: "Auto-generate FAQs from resolved conversations. Your AI Agent learns from every successful interaction and gets smarter over time.",
  },
  {
    icon: FileText,
    title: "Document Training",
    desc: "Upload URLs, PDFs, and knowledge articles. Captain ingests your content and uses it to answer patient questions accurately with source citations.",
  },
  {
    icon: FlaskConical,
    title: "Playground Testing",
    desc: "Test your AI Agent before it goes live. Send messages, verify responses, and fine-tune behavior until it matches your brand voice perfectly.",
  },
  {
    icon: Inbox,
    title: "Inbox-Specific Agents",
    desc: "Deploy different AI personalities per channel. Your WhatsApp agent can differ from your website widget — each tuned for its audience.",
  },
  {
    icon: Settings2,
    title: "Agent Configuration",
    desc: "Name your agent, set its personality, define its role. Customize closing messages, handoff behavior, and escalation triggers.",
  },
  {
    icon: Sparkles,
    title: "Auto-Learning",
    desc: "Captain captures key details as memories from conversations. It builds a growing knowledge base that improves accuracy over time.",
  },
];

export const captainCapabilities = [
  {
    icon: BookOpen,
    title: "Source Citations",
    desc: "Every AI response can include citations from your knowledge base, so patients and staff know where the information comes from.",
  },
  {
    icon: Brain,
    title: "Memory System",
    desc: "Key details from patient interactions are captured and recalled in future conversations — no repetitive questions.",
  },
  {
    icon: Shield,
    title: "Guardrails & Compliance",
    desc: "Set boundaries on what your AI can and cannot say. Medical disclaimers, scope limitations, and escalation rules are built in.",
  },
  {
    icon: Languages,
    title: "Multilingual Support",
    desc: "Train your agent in multiple languages. It detects patient language and responds naturally in Arabic, English, Hindi, and more.",
  },
];
