import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { DentalPage } from "./pages/DentalPage";
import { SpecialtyPage } from "./pages/SpecialtyPage";
import { ChatPage } from "./pages/ChatPage";
import { VoicePage } from "./pages/VoicePage";
import { AIAgentsPage } from "./pages/AIAgentsPage";
import { BookingsPage } from "./pages/BookingsPage";
import { CRMPage } from "./pages/CRMPage";
import { AnalyticsPage } from "./pages/AnalyticsPage";
import { AutomationsPage } from "./pages/AutomationsPage";
import { EMRPage } from "./pages/EMRPage";
import { CampaignsPage } from "./pages/CampaignsPage";
import { WidgetsPage } from "./pages/WidgetsPage";
import { IntegrationsPage } from "./pages/IntegrationsPage";
import { PaymentsPage } from "./pages/PaymentsPage";
import { MobilePage } from "./pages/MobilePage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { PrivacyPolicyPage } from "./pages/PrivacyPolicyPage";
import { TermsOfServicePage } from "./pages/TermsOfServicePage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      // Specialties
      { path: "dental", Component: DentalPage },
      { path: "dermatology", Component: SpecialtyPage },
      { path: "optometry", Component: SpecialtyPage },
      { path: "orthopedics", Component: SpecialtyPage },
      { path: "ent", Component: SpecialtyPage },
      { path: "urgent-care", Component: SpecialtyPage },
      { path: "mental-health", Component: SpecialtyPage },
      { path: "veterinary", Component: SpecialtyPage },
      { path: "homecare", Component: SpecialtyPage },
      { path: "aesthetic", Component: SpecialtyPage },
      { path: "longevity-wellness", Component: SpecialtyPage },
      // Platform - Communication
      { path: "chat", Component: ChatPage },
      { path: "voice", Component: VoicePage },
      { path: "widgets", Component: WidgetsPage },
      // Platform - AI & Automation
      { path: "ai-agents", Component: AIAgentsPage },
      { path: "emr", Component: EMRPage },
      { path: "integrations", Component: IntegrationsPage },
      // Platform - Operations
      { path: "bookings", Component: BookingsPage },
      { path: "crm", Component: CRMPage },
      { path: "analytics", Component: AnalyticsPage },
      { path: "automations", Component: AutomationsPage },
      { path: "campaigns", Component: CampaignsPage },
      { path: "payments", Component: PaymentsPage },
      { path: "mobile", Component: MobilePage },
      // Company
      { path: "about", Component: AboutPage },
      { path: "contact", Component: ContactPage },
      { path: "book-a-demo", Component: ContactPage },
      // Legal
      { path: "privacy-policy", Component: PrivacyPolicyPage },
      { path: "terms-of-service", Component: TermsOfServicePage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
