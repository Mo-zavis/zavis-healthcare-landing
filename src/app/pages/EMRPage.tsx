import { AnimatedSection, StaggerContainer, StaggerItem } from "@/app/components/AnimatedSection";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { SEO } from "@/app/components/SEO";
import { Link } from "react-router";
import { ArrowRight, RefreshCw } from "lucide-react";
import { emrFeatures, emrCapabilities } from "@/data/emr";
import { LogoBar } from "@/app/components/LogoBar";
import { VisualFlow } from "@/app/components/VisualFlow";
import { emrPartners } from "@/data/brand-partners";
import { PractoIcon, WhatsAppIcon } from "@/app/components/BrandIcons";

export function EMRPage() {
  return (
    <div className="bg-[#f8f8f6] min-h-screen overflow-hidden">
      <SEO title="EMR Integration Platform" description="Bidirectional EMR sync for appointments, patient records, and billing. Connect with Practo, Medas, Unite, and more." />
      <section className="relative pt-12 sm:pt-16 pb-16 lg:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#006828]/[0.04] via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-[1200px] mx-auto relative">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <AnimatedSection className="flex-1 text-center lg:text-left" direction="left">
              <div className="inline-flex items-center gap-2 bg-[#006828]/[0.08] rounded-full px-4 py-1.5 mb-6">
                <span className="font-['Geist',sans-serif] font-medium text-[#006828] text-sm">
                  EMR &middot; Two-Way Integration
                </span>
              </div>
              <h1 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[32px] sm:text-[44px] lg:text-[58px] leading-[1.05] text-[#1c1c1c] tracking-[-0.04em] mb-5 max-w-4xl mx-auto lg:mx-0">
                Your EMR and Zavis.{" "}
                <span className="text-[#006828]">One source of truth.</span>
              </h1>
              <p className="font-['Geist',sans-serif] font-medium text-sm sm:text-base text-black/50 leading-relaxed max-w-[560px] mx-auto lg:mx-0 mb-8">
                Bidirectional sync gives every team member access to live
                schedules, patient records, and booking data. Zero extra work.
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
                  src="/assets/emr-hero.png"
                  alt="Two healthcare professionals shaking hands in office with EMR sync status overlay on dual monitors"
                  className="w-full h-auto object-cover aspect-[4/3]"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* EMR Partners + Sync Flow */}
      <section className="px-4 sm:px-6 lg:px-8 pb-12">
        <div className="max-w-[1200px] mx-auto">
          <AnimatedSection className="mb-8">
            <LogoBar logos={emrPartners} title="Integrated EMR Partners" iconSize="h-10 w-36" />
          </AnimatedSection>
          <AnimatedSection>
            <VisualFlow
              steps={[
                { icon: PractoIcon, label: "Your EMR" },
                { icon: RefreshCw, label: "Zavis Sync" },
                { icon: WhatsAppIcon, label: "Patient Channels" },
              ]}
            />
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1200px] mx-auto">
          <AnimatedSection className="text-center mb-12 lg:mb-16">
            <h2 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[24px] sm:text-[32px] lg:text-[44px] leading-[1.1] text-[#1c1c1c] tracking-tight mb-4 max-w-2xl mx-auto">
              Zero double entry. Zero stale data.
            </h2>
            <p className="font-['Geist',sans-serif] font-medium text-sm text-black/45 max-w-[500px] mx-auto">
              Every feature keeps your EMR and Zavis in sync so your team works from one source of truth.
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {emrFeatures.map((f, i) => (
              <StaggerItem key={i}>
                <div className="bg-white rounded-2xl p-6 border border-black/[0.06] hover:shadow-card hover:border-[#006828]/15 transition-all duration-300 h-full">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#006828]/10 to-[#006828]/5 flex items-center justify-center mb-3">
                    <f.icon className="w-5 h-5 text-[#006828]" />
                  </div>
                  <h3 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-lg tracking-tight text-[#1c1c1c] mb-2">
                    {f.title}
                  </h3>
                  <p className="font-['Geist',sans-serif] font-medium text-[13px] text-black/45 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#1c1c1c] to-[#111]">
        <div className="max-w-[1200px] mx-auto">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[24px] sm:text-[32px] lg:text-[44px] leading-[1.1] text-white tracking-tight mb-4">
              Built for real healthcare systems
            </h2>
            <p className="font-['Geist',sans-serif] font-medium text-sm text-white/50 max-w-[480px] mx-auto">
              One EMR or five across a hospital group, Zavis connects them all.
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {emrCapabilities.map((c, i) => (
              <StaggerItem key={i}>
                <div className="bg-white/[0.06] backdrop-blur-sm rounded-2xl p-6 border border-white/[0.08] hover:bg-white/[0.10] transition-colors h-full">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-4">
                    <c.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-lg text-white mb-2">
                    {c.title}
                  </h3>
                  <p className="font-['Geist',sans-serif] font-medium text-[13px] text-white/60 leading-relaxed">
                    {c.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="max-w-[800px] mx-auto bg-gradient-to-br from-[#1c1c1c] to-[#2a2a2a] rounded-3xl p-8 sm:p-12 text-center">
            <h2 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[24px] sm:text-[32px] lg:text-[44px] leading-[1.1] text-white tracking-tight mb-4">
              Ready to connect your EMR?
            </h2>
            <p className="font-['Geist',sans-serif] text-white/50 text-sm mb-8 max-w-md mx-auto">
              See how bidirectional EMR sync gives your team one source of truth.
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
