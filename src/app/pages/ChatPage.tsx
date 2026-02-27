import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/app/components/AnimatedSection";
import { Link } from "react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { channels, chatFeatures } from "@/data/chat";

export function ChatPage() {
  return (
    <div className="bg-[#f8f8f6] min-h-screen overflow-hidden">
      {/* Hero */}
      <section className="relative pt-12 sm:pt-16 pb-16 lg:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gradient-to-br from-[#006828]/[0.04] via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1200px] mx-auto relative">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <AnimatedSection className="flex-1 text-center lg:text-left" direction="left">
              <div className="inline-flex items-center gap-2 bg-[#006828]/[0.08] rounded-full px-4 py-1.5 mb-6">
                <span className="font-['Geist',sans-serif] font-medium text-[#006828] text-sm">
                  Omnichannel Inbox
                </span>
              </div>
              <h1 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[32px] sm:text-[44px] lg:text-[58px] leading-[1.05] text-[#1c1c1c] tracking-[-0.04em] mb-6">
                One conversation per patient,{" "}
                <span className="text-[#006828]">every channel</span>
              </h1>
              <p className="font-['Geist',sans-serif] font-medium text-sm sm:text-base text-black/50 leading-relaxed max-w-md mx-auto lg:mx-0 mb-8">
                WhatsApp, Instagram, Facebook, LinkedIn, Snapchat, TikTok, web
                chat, and website widget — all connected in a single patient
                timeline with Google Ads and Meta lead forms auto-ingested.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-black text-white px-10 py-3.5 rounded-full font-['Bricolage_Grotesque',sans-serif] font-medium shadow-hero-btn hover:bg-gray-800 transition-all hover:gap-3"
              >
                Book a Demo
                <ArrowRight className="w-4 h-4" />
              </Link>
            </AnimatedSection>
            <AnimatedSection className="flex-1 relative" direction="right">
              <div className="absolute -inset-3 bg-gradient-to-br from-[#006828]/8 via-transparent to-[#006828]/4 rounded-[36px] blur-xl" />
              <div className="relative rounded-2xl lg:rounded-[32px] overflow-hidden ring-1 ring-black/10 shadow-xl">
                <ImageWithFallback
                  src="/assets/shared-omnichannel-inbox.png"
                  alt="Omnichannel patient inbox"
                  className="w-full h-auto object-cover aspect-[4/3]"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Channels Bar */}
      <section className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="max-w-[1000px] mx-auto">
          <p className="text-center font-['Geist',sans-serif] font-medium text-xs text-black/30 uppercase tracking-widest mb-6">
            Connected Channels
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {channels.map((ch) => (
              <div
                key={ch.name}
                className="flex items-center gap-2 bg-white rounded-full px-4 py-2.5 border border-black/[0.06] hover:border-black/15 hover:shadow-sm transition-all"
              >
                <ch.icon className="w-4 h-4" style={{ color: ch.color }} />
                <span className="font-['Geist',sans-serif] font-medium text-sm text-black/70">
                  {ch.name}
                </span>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </section>

      {/* Features Grid */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1200px] mx-auto">
          <AnimatedSection className="text-center mb-12 lg:mb-16">
            <h2 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[24px] sm:text-[32px] lg:text-[44px] leading-[1.1] text-[#1c1c1c] tracking-tight mb-4 max-w-2xl mx-auto">
              Multi-branch, multi-number — one unified view
            </h2>
            <p className="font-['Geist',sans-serif] font-medium text-sm text-black/45 max-w-[500px] mx-auto">
              Every patient interaction is captured with source attribution,
              routed to the right team member, and resolved — with AI
              assistance at every step.
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
            {chatFeatures.map((f, i) => (
              <StaggerItem key={i}>
                <div className="bg-white rounded-2xl p-6 sm:p-7 border border-black/[0.06] hover:shadow-card hover:border-[#006828]/15 hover:-translate-y-0.5 transition-all duration-300 h-full">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#006828]/10 to-[#006828]/5 flex items-center justify-center mb-4">
                    <f.icon className="w-5 h-5 text-[#006828]" />
                  </div>
                  <h3 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-lg sm:text-xl tracking-tight text-[#1c1c1c] mb-2">
                    {f.title}
                  </h3>
                  <p className="font-['Geist',sans-serif] font-medium text-[13px] text-black/45 leading-relaxed">
                    {f.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* AI Assistance Section */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#006828]">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <AnimatedSection className="flex-1" direction="left">
              <span className="inline-block text-white/50 font-['Geist',sans-serif] font-medium text-xs uppercase tracking-widest mb-4">
                Built-in AI
              </span>
              <h2 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[24px] sm:text-[32px] lg:text-[44px] leading-[1.1] text-white tracking-tight mb-6">
                AI-powered assistance in every conversation
              </h2>
              <div className="space-y-4">
                {[
                  { title: "Smart Summaries", desc: "AI condenses long patient conversations into quick, actionable briefs so coordinators get context instantly." },
                  { title: "Drafted Replies", desc: "Context-aware responses ready for one-click sending, based on conversation history and patient profile." },
                  { title: "Answer Suggestions", desc: "AI recommends the best reply based on patient intent, history, and your organization's protocols." },
                  { title: "Automated Routing", desc: "Conversations are assigned to the right team member based on branch, department, language, and SLAs." },
                  { title: "Team Efficiency Boost", desc: "Reduce average handle time and first-response time with AI working alongside every coordinator." },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-white/60 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-['Geist',sans-serif] font-semibold text-sm text-white">
                        {item.title}
                      </span>
                      <span className="font-['Geist',sans-serif] font-medium text-sm text-white/60">
                        {" — "}{item.desc}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
            <AnimatedSection className="flex-1 relative" direction="right">
              <div className="absolute -inset-2 bg-white/10 rounded-[36px] blur-lg" />
              <div className="relative rounded-2xl lg:rounded-[32px] overflow-hidden ring-1 ring-white/20">
                <ImageWithFallback
                  src="/assets/shared-team-collaboration.png"
                  alt="AI-powered patient communication"
                  className="w-full h-auto object-cover aspect-[4/3]"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="max-w-[800px] mx-auto bg-gradient-to-br from-[#1c1c1c] to-[#2a2a2a] rounded-3xl p-8 sm:p-12 text-center">
            <h2 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[24px] sm:text-[32px] lg:text-[44px] leading-[1.1] text-white tracking-tight mb-4">
              Ready to unify every patient conversation?
            </h2>
            <p className="font-['Geist',sans-serif] text-white/50 text-sm mb-8 max-w-md mx-auto">
              See how Zavis brings WhatsApp, Instagram, Facebook, LinkedIn,
              Snapchat, TikTok, web chat, and ad leads into one intelligent inbox.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-white text-black px-10 py-3.5 rounded-full font-['Bricolage_Grotesque',sans-serif] font-medium hover:bg-white/90 transition-all hover:gap-3"
            >
              Book a Demo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
}
