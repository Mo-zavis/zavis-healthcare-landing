import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/app/components/AnimatedSection";
import { Link } from "react-router";
import {
  Phone,
  PhoneOff,
  Mic,
  MicOff,
  Pause,
  Volume2,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { ctiFeatures, coordinatorSteps, aiAssistSteps } from "@/data/voice";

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
                Screen pop with patient profile and open tasks on every call.
                Click-to-call from any thread, book into your EMR with live
                schedules, and capture recordings in the same conversation
                timeline.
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

      {/* Call UI Mock */}
      <AnimatedSection className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[380px] mx-auto">
          <div className="bg-gradient-to-b from-[#1c1c1c] to-[#111] rounded-3xl p-8 text-center shadow-2xl ring-1 ring-white/10">
            <div className="w-20 h-20 rounded-full bg-white/[0.06] mx-auto mb-4 flex items-center justify-center ring-1 ring-white/10">
              <Phone className="w-8 h-8 text-white" />
            </div>
            <p className="font-['Bricolage_Grotesque',sans-serif] font-medium text-white text-lg mb-1">Patient #12123</p>
            <p className="font-['Geist',sans-serif] text-white/50 text-sm mb-8">connecting...</p>
            <div className="flex justify-center gap-5">
              {[
                { Icon: PhoneOff, label: "End", color: "bg-red-500" },
                { Icon: MicOff, label: "Mute", color: "bg-white/[0.06]" },
                { Icon: Pause, label: "Hold", color: "bg-white/[0.06]" },
                { Icon: Volume2, label: "Speaker", color: "bg-white/[0.06]" },
              ].map(({ Icon, label, color }) => (
                <div key={label} className="flex flex-col items-center gap-1">
                  <div className={`w-12 h-12 rounded-full ${color} flex items-center justify-center ring-1 ring-white/10`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-white/40 text-xs font-['Geist',sans-serif]">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* CTI Features */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1200px] mx-auto">
          <AnimatedSection className="text-center mb-12 lg:mb-16">
            <h2 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[24px] sm:text-[32px] lg:text-[44px] leading-[1.1] text-[#1c1c1c] tracking-tight mb-4 max-w-2xl mx-auto">
              Native CTI controls, built into Zavis
            </h2>
            <p className="font-['Geist',sans-serif] font-medium text-sm text-black/45 max-w-[500px] mx-auto">
              Answer, hold, mute, transfer, conference, and wrap codes — no
              third-party softphone required. Map call queues to clinics and
              departments for routing and reporting.
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ctiFeatures.map((f, i) => (
              <StaggerItem key={i}>
                <div className="bg-white rounded-2xl p-6 border border-black/[0.06] hover:shadow-card hover:border-[#006828]/15 hover:-translate-y-0.5 transition-all duration-300 h-full">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#006828]/10 to-[#006828]/5 flex items-center justify-center mb-4">
                    <f.icon className="w-5 h-5 text-[#006828]" />
                  </div>
                  <h3 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-lg tracking-tight text-[#1c1c1c] mb-2">{f.title}</h3>
                  <p className="font-['Geist',sans-serif] font-medium text-[13px] text-black/45 leading-relaxed">{f.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Coordinator Led & AI Assist */}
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
                <div className="space-y-3.5">
                  {coordinatorSteps.map((step, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#006828]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="font-['Geist',sans-serif] font-semibold text-xs text-[#006828]">{i + 1}</span>
                      </div>
                      <p className="font-['Geist',sans-serif] font-medium text-sm text-black/60 leading-relaxed">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="bg-[#006828] rounded-2xl p-6 sm:p-8 h-full">
                <span className="inline-block bg-white text-[#006828] font-['Geist',sans-serif] font-medium text-xs px-4 py-1.5 rounded-full mb-5">AI Assist</span>
                <h3 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-xl sm:text-2xl tracking-tight text-white mb-5">AI-enhanced call intelligence</h3>
                <div className="space-y-3.5">
                  {aiAssistSteps.map((step, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-white/60 mt-0.5 flex-shrink-0" />
                      <p className="font-['Geist',sans-serif] font-medium text-sm text-white/80 leading-relaxed">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* AI Features - Fixed orange to green */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1200px] mx-auto">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[24px] sm:text-[32px] lg:text-[44px] leading-[1.1] text-black tracking-tight mb-4 max-w-2xl mx-auto">
              AI assist on every call
            </h2>
            <p className="font-['Geist',sans-serif] font-medium text-sm text-black/45 max-w-[480px] mx-auto">
              Real-time transcripts, auto summaries, live translation, and
              sentiment analysis — built into every call.
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Real-time transcript", icon: Mic, desc: "Every word captured live as the call happens, with smart prompts for coordinators" },
              { label: "Auto summary", icon: CheckCircle2, desc: "Key points, outcomes, and next steps extracted automatically after each call" },
              { label: "Live translation", icon: Phone, desc: "Bilingual handling with on-the-fly Arabic-English translation during the call" },
              { label: "Sentiment analysis (Beta)", icon: Volume2, desc: "Intent polarity, confidence score, and coach prompts saved to the timeline" },
            ].map((item, i) => (
              <StaggerItem key={i}>
                <div className="bg-white rounded-xl p-5 border border-black/[0.06] text-center hover:shadow-card hover:-translate-y-0.5 transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#006828]/10 to-[#006828]/5 flex items-center justify-center mx-auto mb-3">
                    <item.icon className="w-5 h-5 text-[#006828]" />
                  </div>
                  <p className="font-['Bricolage_Grotesque',sans-serif] font-medium text-sm text-black mb-1">{item.label}</p>
                  <p className="font-['Geist',sans-serif] text-xs text-black/40">{item.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Integration callout */}
      <AnimatedSection className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[800px] mx-auto">
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-black/[0.06] text-center">
            <p className="font-['Geist',sans-serif] font-medium text-sm text-black/50 leading-relaxed">
              <span className="text-black font-semibold">Already using Avaya, Twilio, or another telephony provider?</span>{" "}
              Zavis supports hybrid setups — keep your existing infrastructure while adding screen pop, AI transcription, sentiment analysis, and one-click booking on top.
            </p>
          </div>
        </div>
      </AnimatedSection>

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
