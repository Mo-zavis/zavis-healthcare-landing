import { useState } from "react";
import { Link } from "react-router";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/app/components/AnimatedSection";
import { Timeline } from "@/app/components/Timeline";
import { homeTabs, homeTabContent, platformPillars } from "@/data/home";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function HomePage() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="bg-[#f8f8f6] min-h-screen overflow-hidden">
      {/* Hero */}
      <section className="relative px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-20 pb-16 lg:pb-28 overflow-hidden">
        {/* Subtle decorative gradient */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-[#006828]/[0.04] via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#006828]/[0.03] via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1400px] mx-auto relative">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <AnimatedSection className="flex-1 text-center lg:text-left z-10" direction="left">
              <div className="inline-flex items-center gap-2 bg-[#006828]/[0.08] rounded-full px-4 py-1.5 mb-6">
                <span className="w-2 h-2 rounded-full bg-[#006828] animate-pulse" />
                <span className="font-['Geist',sans-serif] font-medium text-[#006828] text-sm">
                  AI-Native Healthcare Platform
                </span>
              </div>
              <h1 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[34px] sm:text-[46px] lg:text-[60px] leading-[1.05] text-[#1c1c1c] tracking-[-0.04em] mb-6">
                The Patient Success{" "}
                <span className="text-[#006828]">Platform</span>{" "}
                Built for Healthcare.
              </h1>
              <p className="font-['Geist',sans-serif] font-medium text-base sm:text-lg text-black/50 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
                The AI-native Patient Success Platform for healthcare. Chat,
                Voice, AI Agents, and Bookings in one unified timeline —
                powered by AI that handles routine operations so your team can
                focus on care.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-black text-white px-8 sm:px-10 py-3.5 rounded-full font-['Bricolage_Grotesque',sans-serif] font-medium shadow-hero-btn hover:bg-gray-800 transition-all hover:gap-3"
                >
                  Book a Demo
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <span className="font-['Geist',sans-serif] text-sm text-black/40">
                  Go live in 24 hours
                </span>
              </div>
            </AnimatedSection>

            <AnimatedSection className="flex-1 relative" direction="right">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-[#006828]/10 via-transparent to-[#006828]/5 rounded-[40px] blur-xl" />
                <div className="relative rounded-2xl lg:rounded-[32px] overflow-hidden shadow-2xl ring-1 ring-black/10">
                  <ImageWithFallback
                    src="/assets/hero-platform-graphic.png"
                    alt="Zavis AI Patient Success Platform"
                    className="w-full h-auto object-cover aspect-[4/3]"
                  />
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Client Logo Ticker */}
          <div className="mt-14 lg:mt-20">
            <p className="text-center font-['Geist',sans-serif] text-xs text-black/30 uppercase tracking-widest mb-6">
              Trusted by leading healthcare brands
            </p>
            <style>{`
              @keyframes logo-scroll {
                from { transform: translateX(0); }
                to { transform: translateX(-50%); }
              }
            `}</style>
            <div
              className="relative overflow-hidden max-w-[1000px] mx-auto"
              style={{
                maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
                WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
              }}
            >
              <div
                className="flex items-center gap-12 sm:gap-16 w-max hover:[animation-play-state:paused]"
                style={{ animation: "logo-scroll 35s linear infinite" }}
              >
                {[...Array(2)].flatMap((_, setIdx) =>
                  [
                    { src: "/assets/clients/client-logo-1.png", name: "Dental Nation" },
                    { src: "/assets/clients/kent-healthcare.png", name: "Kent Healthcare" },
                    { src: "/assets/clients/main-logo.png", name: "ECLA" },
                    { src: "/assets/clients/neurosolution-center-dubai.png", name: "Neurosolution Center" },
                    { src: "/assets/clients/flowspace-logo.png", name: "Flow Space" },
                    { src: "/assets/clients/client-image-3157.png", name: "GS Poly Clinic" },
                    { src: "/assets/clients/client-image-3161.png", name: "Dr. Leila Soudah Clinic" },
                    { src: "/assets/clients/client-image-3162.png", name: "My London Skin Clinic" },
                    { src: "/assets/clients/client-image-3163.png", name: "Modern Aesthetics" },
                  ].map((logo, i) => (
                    <img
                      key={`${setIdx}-${i}`}
                      src={logo.src}
                      alt={logo.name}
                      className="h-7 sm:h-9 w-auto object-contain opacity-40 grayscale hover:grayscale-0 hover:opacity-80 transition-all duration-500 flex-shrink-0"
                      draggable={false}
                    />
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <AnimatedSection className="px-4 sm:px-6 lg:px-8 pb-16 lg:pb-28">
        <div className="max-w-[1100px] mx-auto">
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-b from-black/20 to-black/5 rounded-3xl sm:rounded-[28px] blur-sm" />
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden ring-1 ring-black/10 shadow-[0px_20px_50px_-12px_rgba(0,0,0,0.25)]">
              <ImageWithFallback
                src="/assets/home-dashboard-preview.png"
                alt="Zavis dashboard preview"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Value Props - replaces generic "Chat | Voice | AI" */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1200px] mx-auto">
          <AnimatedSection className="text-center mb-12 lg:mb-16">
            <h2 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-2xl sm:text-3xl md:text-4xl lg:text-[44px] text-black tracking-tight mb-5 max-w-3xl mx-auto leading-[1.1]">
              Replace 5 disconnected tools with one intelligent platform
            </h2>
            <p className="font-['Geist',sans-serif] font-medium text-sm sm:text-base text-black/50 leading-relaxed max-w-2xl mx-auto">
              Every patient conversation, call, booking, and follow-up lives in
              a single timeline — connected to your EMR, ad platforms, and
              payment systems.
            </p>
          </AnimatedSection>

          {/* Stats bar */}
          <AnimatedSection delay={0.1}>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {[
                { value: "60-90%", label: "Routine operations handled by AI" },
                { value: "<10s", label: "Escalation to human with full context" },
                { value: "24hrs", label: "From signup to go-live" },
                { value: "1", label: "Unified timeline for every patient" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-5 sm:p-6 border border-black/[0.06] hover:border-[#006828]/20 transition-all group"
                >
                  <p className="font-['Bricolage_Grotesque',sans-serif] font-medium text-2xl sm:text-3xl lg:text-4xl text-[#006828] mb-2 tracking-tight">
                    {stat.value}
                  </p>
                  <p className="font-['Geist',sans-serif] text-xs sm:text-sm text-black/50">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Platform Pillars */}
      <section className="py-8 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1200px] mx-auto">
          <AnimatedSection className="text-center mb-8 lg:mb-10">
            <h2 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-xl sm:text-2xl md:text-3xl text-black tracking-tight">
              Everything you need, nothing you don't
            </h2>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {platformPillars.map((p) => (
              <StaggerItem key={p.title}>
                <Link
                  to={p.to}
                  className="group bg-white rounded-2xl p-4 sm:p-5 border border-black/[0.06] hover:shadow-card hover:border-[#006828]/20 hover:-translate-y-0.5 transition-all duration-300 block h-full"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#006828]/10 to-[#006828]/5 flex items-center justify-center mb-3 group-hover:from-[#006828]/20 group-hover:to-[#006828]/10 transition-all">
                    <p.icon className="w-5 h-5 text-[#006828]" />
                  </div>
                  <h3 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-sm tracking-tight text-[#1c1c1c] mb-1">
                    {p.title}
                  </h3>
                  <p className="font-['Geist',sans-serif] text-xs text-black/40 leading-relaxed">
                    {p.desc}
                  </p>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Tabs - Platform Deep Dive */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1200px] mx-auto">
          <AnimatedSection>
            <h2 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-2xl sm:text-3xl md:text-4xl lg:text-[44px] text-center text-black tracking-tight mb-4 max-w-3xl mx-auto leading-[1.1]">
              One platform, every patient touchpoint
            </h2>
            <p className="text-center font-['Geist',sans-serif] font-medium text-sm text-black/40 mb-10 lg:mb-12">
              Explore how Zavis handles each stage of the patient journey.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="flex overflow-x-auto sm:justify-center gap-1 mb-10 px-2 pb-2 -mx-2 scrollbar-none">
              {homeTabs.map((tab, index) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(index)}
                  className={`px-3 sm:px-5 py-2.5 font-['Bricolage_Grotesque',sans-serif] font-semibold text-xs sm:text-sm uppercase tracking-wide transition-all border-b-2 whitespace-nowrap flex-shrink-0 ${
                    activeTab === index
                      ? "text-[#006828] border-[#006828]"
                      : "text-black/30 border-transparent hover:text-black/50 hover:border-black/10"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </AnimatedSection>

          <div className="bg-white rounded-2xl lg:rounded-[32px] overflow-hidden shadow-sm border border-black/[0.06]">
            <div className="flex flex-col lg:flex-row">
              <div className="p-6 sm:p-8 lg:p-10 lg:w-[50%]">
                <h3 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[22px] sm:text-[26px] lg:text-[32px] leading-tight tracking-tight text-[#1c1c1c] mb-3">
                  {homeTabContent[activeTab].title}
                </h3>
                <p className="font-['Geist',sans-serif] font-medium text-black/40 mb-6 sm:mb-8 text-sm">
                  {homeTabContent[activeTab].subtitle}
                </p>
                <div className="space-y-5 sm:space-y-6">
                  {homeTabContent[activeTab].features.map((f, i) => (
                    <div key={i} className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#006828] mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="font-['Geist',sans-serif] font-semibold text-black tracking-tight mb-1.5">
                          {f.heading}
                        </h4>
                        <p className="font-['Geist',sans-serif] font-medium text-[13px] text-black/45 leading-relaxed">
                          {f.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:w-[50%] bg-gradient-to-br from-[#f8f9f4] to-[#f0f2ec] overflow-hidden border-t lg:border-t-0 lg:border-l border-black/[0.06]">
                <ImageWithFallback
                  src={homeTabContent[activeTab].image}
                  alt={homeTabContent[activeTab].imageAlt}
                  className="w-full h-full object-cover min-h-[240px] sm:min-h-[300px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Before / After */}
      <section className="py-8 lg:py-16 px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="max-w-[900px] mx-auto">
          <div className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm border border-black/[0.06]">
            <div className="grid md:grid-cols-2">
              {/* Today */}
              <div className="p-6 sm:p-8 bg-black/[0.02] border-b md:border-b-0 md:border-r border-black/[0.06]">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full bg-black/20" />
                  <p className="font-['Bricolage_Grotesque',sans-serif] font-medium text-xs text-black/40 uppercase tracking-wider">
                    Today
                  </p>
                </div>
                <p className="font-['Geist',sans-serif] font-medium text-sm text-black/50 leading-relaxed">
                  Patients call, wait on hold, leave voicemails, send WhatsApp
                  messages, DM on Instagram — and your team scrambles between 5
                  different tools. Context is lost, leads fall through the cracks,
                  and your front desk is overwhelmed.
                </p>
              </div>
              {/* With Zavis */}
              <div className="p-6 sm:p-8 bg-[#006828]/[0.03]">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full bg-[#006828]" />
                  <p className="font-['Bricolage_Grotesque',sans-serif] font-medium text-xs text-[#006828] uppercase tracking-wider">
                    With Zavis
                  </p>
                </div>
                <p className="font-['Geist',sans-serif] font-medium text-sm text-black/70 leading-relaxed">
                  Every patient inquiry — from WhatsApp to TikTok to phone calls — lands
                  in one timeline. AI agents respond instantly, qualify intent, book into
                  your EMR, and follow up automatically. Coordinators handle complex cases
                  with full context, smart summaries, and drafted replies.
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>

      <Timeline />
    </div>
  );
}
