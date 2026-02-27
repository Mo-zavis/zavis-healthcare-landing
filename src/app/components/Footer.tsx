import { Link } from "react-router";
import { ZavisLogo } from "./Navbar";

const footerLinks = [
  {
    title: "Solutions",
    links: [
      { label: "Dental", to: "/dental" },
      { label: "Dermatology", to: "/dermatology" },
      { label: "Optometry", to: "/optometry" },
      { label: "Orthopedics", to: "/orthopedics" },
      { label: "ENT", to: "/ent" },
      { label: "Urgent Care", to: "/urgent-care" },
      { label: "Mental Health", to: "/mental-health" },
      { label: "Veterinary", to: "/veterinary" },
      { label: "Homecare", to: "/homecare" },
      { label: "Aesthetic", to: "/aesthetic" },
      { label: "Longevity & Wellness", to: "/longevity-wellness" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "Omnichannel Inbox", to: "/chat" },
      { label: "Voice", to: "/voice" },
      { label: "AI Agents", to: "/ai-agents" },
      { label: "Bookings", to: "/bookings" },
      { label: "EMR Integration", to: "/emr" },
      { label: "CRM", to: "/crm" },
      { label: "Analytics", to: "/analytics" },
      { label: "Automations", to: "/automations" },
      { label: "Campaigns", to: "/campaigns" },
      { label: "Payments", to: "/payments" },
      { label: "Integrations", to: "/integrations" },
      { label: "Widgets", to: "/widgets" },
      { label: "Mobile App", to: "/mobile" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-black text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div className="col-span-2 md:col-span-1">
            <Link to="/">
              <ZavisLogo color="white" />
            </Link>
            <p className="mt-4 text-white/60 font-['Geist',sans-serif] text-sm leading-relaxed">
              AI-native Patient Success Platform for healthcare organizations.
            </p>
          </div>
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-white mb-4">
                {section.title}
              </h4>
              <ul className="space-y-2 text-white/60 font-['Geist',sans-serif] text-sm">
                {section.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/40 font-['Geist',sans-serif] text-sm">
          <span>&copy; 2026 Zavis. All rights reserved.</span>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
