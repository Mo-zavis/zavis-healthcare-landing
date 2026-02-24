import { Link, useLocation } from "react-router";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/app/components/AnimatedSection";
import { CheckCircle2, ArrowRight, AlertTriangle } from "lucide-react";
import { specialties } from "@/data/specialties";

export function SpecialtyPage() {
  const location = useLocation();
  const slug = location.pathname.replace("/", "");
  const data = specialties[slug];

  if (!data) {
    return (
      <div className="bg-[#f8f8f6] min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-2xl text-[#1c1c1c] mb-3">
            Specialty not found
          </h1>
          <Link to="/" className="text-[#006828] font-['Geist',sans-serif] font-medium text-sm hover:underline">
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  const Icon = data.icon;

  return (
    <div className="bg-[#f8f8f6] min-h-screen overflow-hidden">
      {/* Hero */}
      <section className="relative pt-12 sm:pt-16 pb-16 lg:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#006828]/[0.04] via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#006828]/[0.03] via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1200px] mx-auto text-center relative">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 bg-[#006828]/[0.08] rounded-full px-4 py-1.5 mb-6">
              <Icon className="w-4 h-4 text-[#006828]" />
              <span className="font-['Geist',sans-serif] font-medium text-[#006828] text-sm">
                {data.badge}
              </span>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <h1 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[32px] sm:text-[44px] lg:text-[58px] leading-[1.05] text-[#1c1c1c] tracking-[-0.04em] mb-5 max-w-3xl mx-auto">
              {data.heroTitle}{" "}
              <span className="text-[#006828]">{data.heroAccent}</span>
            </h1>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <p className="font-['Geist',sans-serif] font-medium text-sm sm:text-base text-black/50 leading-relaxed max-w-[560px] mx-auto mb-8">
              {data.heroDescription}
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-black text-white px-10 py-3.5 rounded-full font-['Bricolage_Grotesque',sans-serif] font-medium shadow-hero-btn hover:bg-gray-800 transition-all hover:gap-3"
            >
              Book a Demo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Pain Points */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1200px] mx-auto">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[24px] sm:text-[32px] lg:text-[44px] leading-[1.1] text-[#1c1c1c] tracking-tight mb-4 max-w-2xl mx-auto">
              Challenges {data.name.toLowerCase()} practices face today
            </h2>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {data.painPoints.map((point, i) => (
              <StaggerItem key={i}>
                <div className="bg-white rounded-2xl p-6 border border-black/[0.06] hover:shadow-sm transition-shadow h-full">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#1c1c1c]/[0.06] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <AlertTriangle className="w-4 h-4 text-[#1c1c1c]/50" />
                    </div>
                    <div>
                      <h3 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-base text-[#1c1c1c] mb-1.5">
                        {point.title}
                      </h3>
                      <p className="font-['Geist',sans-serif] font-medium text-[13px] text-black/45 leading-relaxed">
                        {point.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Features - How Zavis Solves It */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#1c1c1c] to-[#111]">
        <div className="max-w-[1200px] mx-auto">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[24px] sm:text-[32px] lg:text-[40px] leading-[1.1] text-white tracking-tight mb-4">
              How Zavis transforms your {data.name.toLowerCase()} practice
            </h2>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.features.map((feature, i) => (
              <StaggerItem key={i}>
                <div className="bg-white/[0.06] backdrop-blur-sm rounded-2xl p-6 border border-white/[0.08] hover:bg-white/[0.10] transition-colors h-full">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-5 h-5 text-white/70" />
                  </div>
                  <h3 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-lg text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="font-['Geist',sans-serif] font-medium text-[13px] text-white/55 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Workflow */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[900px] mx-auto">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[24px] sm:text-[32px] lg:text-[40px] leading-[1.1] text-[#1c1c1c] tracking-tight mb-4">
              How it works
            </h2>
          </AnimatedSection>

          <div className="space-y-0">
            {data.workflows.map((w, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="flex gap-4 sm:gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-[#006828] flex items-center justify-center flex-shrink-0 text-white font-['Bricolage_Grotesque',sans-serif] font-medium text-sm">
                      {i + 1}
                    </div>
                    {i < data.workflows.length - 1 && (
                      <div className="w-px h-full min-h-[48px] bg-[#006828]/20" />
                    )}
                  </div>
                  <div className="pb-8">
                    <h3 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-base text-[#1c1c1c] mb-1">
                      {w.step}
                    </h3>
                    <p className="font-['Geist',sans-serif] font-medium text-[13px] text-black/45 leading-relaxed">
                      {w.detail}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#006828]">
        <div className="max-w-[1200px] mx-auto">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[24px] sm:text-[32px] lg:text-[40px] leading-[1.1] text-white tracking-tight">
              {data.resultHeading}
            </h2>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {data.results.map((r, i) => (
              <StaggerItem key={i}>
                <div className="bg-white/[0.08] backdrop-blur-sm rounded-2xl p-6 border border-white/[0.08]">
                  <div className="font-['Bricolage_Grotesque',sans-serif] font-medium text-xl sm:text-2xl text-white mb-2">
                    {r.metric}
                  </div>
                  <p className="font-['Geist',sans-serif] font-medium text-[13px] text-white/60 leading-relaxed">
                    {r.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="max-w-[800px] mx-auto bg-gradient-to-br from-[#1c1c1c] to-[#2a2a2a] rounded-3xl p-8 sm:p-12 text-center">
            <h2 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[24px] sm:text-[32px] lg:text-[40px] leading-[1.1] text-white tracking-tight mb-4">
              {data.ctaHeading}
            </h2>
            <p className="font-['Geist',sans-serif] text-white/50 text-sm mb-8 max-w-md mx-auto">
              {data.ctaDescription}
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
