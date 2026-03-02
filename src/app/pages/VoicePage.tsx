import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/app/components/AnimatedSection";
import { OrbitalDisplay } from "@/app/components/OrbitalDisplay";
import { Link } from "react-router";
import {
  Phone,
  Mic,
  Volume2,
  CheckCircle2,
  ArrowRight,
  Globe,
} from "lucide-react";
import { ctiFeatures, coordinatorSteps, aiAssistSteps } from "@/data/voice";
import { TwilioIcon, AvayaIcon } from "@/app/components/BrandIcons";

export function VoicePage() {
  return (
    <div className="bg-[#f8f8f6] min-h-screen overflow-hidden">
      {/* Hero */}
      <section className="relative pt-12 sm:pt-16 pb-16 lg:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#006828]/[0.04] via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1200px] mx-auto relative">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <AnimatedSection className="flex-1 text-center lg:text-left" direction="left">
              <div className="inline-flex items-center gap-2 bg-[#006828]/[0.08] rounded-full px-4 py-1.5 mb-6">
                <span className="font-['Geist',sans-serif] font-medium text-[#006828] text-sm">
                  Cloud Voice
                </span>
              </div>
              <h1 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[32px] sm:text-[44px] lg:text-[58px] leading-[1.05] text-[#1c1c1c] tracking-[-0.04em] mb-6">
                Voice built for{" "}
                <span className="text-[#006828]">healthcare</span>
              </h1>
              <p className="font-['Geist',sans-serif] font-medium text-sm sm:text-base text-black/50 leading-relaxed max-w-md mx-auto lg:mx-0 mb-8">
                Screen pop with patient profile on every call. Click-to-call, book into your EMR, and capture recordings in one timeline.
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
                  src="/assets/voice-hero.png"
                  alt="Healthcare voice platform"
                  className="w-full h-auto object-cover aspect-[4/3]"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTI Features — Callab-style: vertical list left, visual right */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1200px] mx-auto">
          <AnimatedSection className="text-center mb-12 lg:mb-16">
            <h2 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[24px] sm:text-[32px] lg:text-[44px] leading-[1.1] text-[#1c1c1c] tracking-tight max-w-2xl mx-auto">
              Native CTI controls, built into{" "}
              <span className="text-[#006828]">Zavis</span>
            </h2>
          </AnimatedSection>

          <div className="flex flex-col lg:flex-row items-stretch gap-8 lg:gap-12">
            {/* Feature list */}
            <AnimatedSection className="flex-1" direction="left">
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-black/[0.06] h-full">
                <div className="space-y-1">
                  {ctiFeatures.map((f, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-4 py-4 border-b border-black/[0.04] last:border-b-0"
                    >
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#006828]/10 to-[#006828]/5 flex items-center justify-center flex-shrink-0">
                        <f.icon className="w-5 h-5 text-[#006828]" />
                      </div>
                      <div>
                        <p className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[15px] text-[#1c1c1c] tracking-tight">
                          {f.title}
                        </p>
                        <p className="font-['Geist',sans-serif] text-xs text-black/40 mt-0.5">
                          {f.sub}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            {/* Visual — stacked UI cards */}
            <AnimatedSection className="flex-1 flex items-center justify-center" direction="right">
              <div className="relative w-full max-w-[420px]">
                {/* Card 1 — Screen pop */}
                <div className="bg-white rounded-2xl p-5 border border-black/[0.06] shadow-lg relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-[#006828] flex items-center justify-center">
                      <Phone className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-['Bricolage_Grotesque',sans-serif] font-medium text-sm text-[#1c1c1c]">Incoming Call</p>
                      <p className="font-['Geist',sans-serif] text-xs text-black/40">+971 50 *** 4821</p>
                    </div>
                    <span className="ml-auto inline-flex items-center gap-1 bg-[#006828]/10 text-[#006828] font-['Geist',sans-serif] font-medium text-xs px-3 py-1 rounded-full">
                      Screen Pop
                    </span>
                  </div>
                  <div className="bg-[#f8f8f6] rounded-xl p-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="font-['Geist',sans-serif] text-xs text-black/40">Patient</span>
                      <span className="font-['Geist',sans-serif] text-xs font-medium text-[#1c1c1c]">Ahmed Al-Rashid</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-['Geist',sans-serif] text-xs text-black/40">Last Visit</span>
                      <span className="font-['Geist',sans-serif] text-xs font-medium text-[#1c1c1c]">12 Feb 2026</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-['Geist',sans-serif] text-xs text-black/40">Open Tasks</span>
                      <span className="font-['Geist',sans-serif] text-xs font-medium text-[#006828]">Follow-up due</span>
                    </div>
                  </div>
                </div>

                {/* Card 2 — Live transcript (stacked behind, offset) */}
                <div className="bg-white rounded-2xl p-4 border border-black/[0.06] shadow-md -mt-4 ml-6 mr-0 relative z-0">
                  <div className="flex items-center gap-2 mb-3">
                    <Mic className="w-4 h-4 text-[#006828]" />
                    <span className="font-['Geist',sans-serif] font-medium text-xs text-[#1c1c1c]">Live Transcript</span>
                    <span className="ml-auto w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="font-['Geist',sans-serif] text-xs text-black/50">
                      <span className="text-black/30">Patient:</span> I need to reschedule my appointment...
                    </p>
                    <p className="font-['Geist',sans-serif] text-xs text-black/50">
                      <span className="text-[#006828]/60">Agent:</span> Let me check available slots for you.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Human-first, AI-enhanced — Tightened to 4 items each */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1200px] mx-auto">
          <AnimatedSection className="text-center mb-10">
            <h2 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[24px] sm:text-[32px] lg:text-[44px] leading-[1.1] text-[#1c1c1c] tracking-tight max-w-2xl mx-auto">
              Human-first, AI-enhanced
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AnimatedSection direction="left">
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-black/[0.06] h-full">
                <span className="inline-block bg-black text-white font-['Geist',sans-serif] font-medium text-xs px-4 py-1.5 rounded-full mb-5">Coordinator Led</span>
                <h3 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-xl sm:text-2xl tracking-tight text-[#1c1c1c] mb-5">Human-first call handling</h3>
                <div className="space-y-4">
                  {coordinatorSteps.map((step, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-full bg-[#006828]/10 flex items-center justify-center flex-shrink-0">
                        <span className="font-['Geist',sans-serif] font-semibold text-xs text-[#006828]">{i + 1}</span>
                      </div>
                      <p className="font-['Geist',sans-serif] font-medium text-sm text-black/60">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="bg-[#006828] rounded-2xl p-6 sm:p-8 h-full">
                <span className="inline-block bg-white text-[#006828] font-['Geist',sans-serif] font-medium text-xs px-4 py-1.5 rounded-full mb-5">AI Assist</span>
                <h3 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-xl sm:text-2xl tracking-tight text-white mb-5">AI-enhanced call intelligence</h3>
                <div className="space-y-4">
                  {aiAssistSteps.map((step, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-white/60 flex-shrink-0" />
                      <p className="font-['Geist',sans-serif] font-medium text-sm text-white/80">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* AI Features — Label only, no descriptions */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1200px] mx-auto">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[24px] sm:text-[32px] lg:text-[44px] leading-[1.1] text-black tracking-tight max-w-2xl mx-auto">
              AI assist on every call
            </h2>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Real-time Transcript", icon: Mic },
              { label: "Auto Summary", icon: CheckCircle2 },
              { label: "Live Translation", icon: Globe },
              { label: "Sentiment Analysis", icon: Volume2 },
            ].map((item, i) => (
              <StaggerItem key={i}>
                <div className="bg-white rounded-xl p-5 border border-black/[0.06] text-center hover:shadow-card transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#006828]/10 to-[#006828]/5 flex items-center justify-center mx-auto mb-3">
                    <item.icon className="w-5 h-5 text-[#006828]" />
                  </div>
                  <p className="font-['Bricolage_Grotesque',sans-serif] font-medium text-sm text-black">{item.label}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Multilingual — Callab-inspired orbital flags + text */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <AnimatedSection className="flex-1" direction="left">
              <OrbitalDisplay
                centerIcon={<Globe className="w-5 h-5 text-white" />}
                innerRing={[
                  { icon: null, label: "UAE", emoji: "\u{1F1E6}\u{1F1EA}" },
                  { icon: null, label: "Saudi", emoji: "\u{1F1F8}\u{1F1E6}" },
                  { icon: null, label: "Kuwait", emoji: "\u{1F1F0}\u{1F1FC}" },
                ]}
                outerRing={[
                  { icon: null, label: "UK", emoji: "\u{1F1EC}\u{1F1E7}" },
                  { icon: null, label: "USA", emoji: "\u{1F1FA}\u{1F1F8}" },
                  { icon: null, label: "India", emoji: "\u{1F1EE}\u{1F1F3}" },
                  { icon: null, label: "Turkey", emoji: "\u{1F1F9}\u{1F1F7}" },
                  { icon: null, label: "France", emoji: "\u{1F1EB}\u{1F1F7}" },
                ]}
                size="md"
              />
            </AnimatedSection>

            <AnimatedSection className="flex-1 text-center lg:text-left" direction="right">
              <h2 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[24px] sm:text-[32px] lg:text-[44px] leading-[1.1] text-[#1c1c1c] tracking-tight mb-5">
                Speak to patients in{" "}
                <span className="text-[#006828]">their language</span>
              </h2>
              <p className="font-['Geist',sans-serif] font-medium text-sm sm:text-base text-black/50 leading-relaxed max-w-md mx-auto lg:mx-0 mb-8">
                Native Arabic dialect support with real-time English translation. Your coordinators handle calls in any language while the system translates, transcribes, and logs everything.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-black text-white px-8 py-3 rounded-full font-['Bricolage_Grotesque',sans-serif] font-medium hover:bg-gray-800 transition-all hover:gap-3"
              >
                Book a Demo
                <ArrowRight className="w-4 h-4" />
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Telephony Partners — Visual hub instead of flat LogoBar */}
      <section className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="max-w-[700px] mx-auto">
            <p className="font-['Geist',sans-serif] text-xs font-medium uppercase tracking-widest text-black/40 text-center mb-8">
              Works with your telephony provider
            </p>
            <div className="flex items-center justify-center gap-6 sm:gap-10">
              {/* Twilio */}
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white ring-1 ring-black/5 flex items-center justify-center shadow-sm">
                  <TwilioIcon className="w-10 h-10 sm:w-14 sm:h-14" />
                </div>
                <span className="font-['Geist',sans-serif] text-xs text-black/40 font-medium">Twilio</span>
              </div>

              {/* Connecting line — Zavis center — Connecting line */}
              <svg className="w-12 sm:w-20 h-1" viewBox="0 0 80 4" fill="none">
                <line x1="0" y1="2" x2="80" y2="2" stroke="#006828" strokeWidth="1.5" strokeDasharray="4 4" strokeOpacity="0.25" />
              </svg>

              <div className="flex flex-col items-center gap-2">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#006828] flex items-center justify-center shadow-lg">
                  <span className="font-['Bricolage_Grotesque',sans-serif] font-semibold text-white text-lg sm:text-xl">Z</span>
                </div>
                <span className="font-['Geist',sans-serif] text-xs text-black/40 font-medium">Zavis</span>
              </div>

              <svg className="w-12 sm:w-20 h-1" viewBox="0 0 80 4" fill="none">
                <line x1="0" y1="2" x2="80" y2="2" stroke="#006828" strokeWidth="1.5" strokeDasharray="4 4" strokeOpacity="0.25" />
              </svg>

              {/* Avaya */}
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white ring-1 ring-black/5 flex items-center justify-center shadow-sm">
                  <AvayaIcon className="w-10 h-10 sm:w-14 sm:h-14" />
                </div>
                <span className="font-['Geist',sans-serif] text-xs text-black/40 font-medium">Avaya</span>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="max-w-[800px] mx-auto bg-gradient-to-br from-[#1c1c1c] to-[#2a2a2a] rounded-3xl p-8 sm:p-12 text-center">
            <h2 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[24px] sm:text-[32px] lg:text-[44px] leading-[1.1] text-white tracking-tight mb-4">
              Ready to upgrade your call operations?
            </h2>
            <p className="font-['Geist',sans-serif] text-white/50 text-sm mb-8 max-w-md mx-auto">
              See how Zavis Voice can transform patient calls into bookings.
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
