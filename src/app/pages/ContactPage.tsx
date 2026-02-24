import { useState } from "react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { AnimatedSection } from "@/app/components/AnimatedSection";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Loader2 } from "lucide-react";

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  const whatsappUrl = "https://wa.me/971501234567?text=Hi%2C%20I%27d%20like%20to%20learn%20more%20about%20Zavis.";

  return (
    <div className="bg-[#f8f8f6] min-h-screen overflow-hidden">
      {/* Hero */}
      <section className="relative pt-12 sm:pt-16 pb-12 lg:pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-gradient-to-br from-[#006828]/[0.04] via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[1200px] mx-auto text-center relative">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 bg-[#006828]/[0.08] rounded-full px-4 py-1.5 mb-6">
              <span className="font-['Geist',sans-serif] font-medium text-[#006828] text-sm">
                Get in Touch
              </span>
            </div>
            <h1 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[32px] sm:text-[44px] lg:text-[58px] leading-[1.05] text-[#1c1c1c] tracking-[-0.04em] mb-5 max-w-3xl mx-auto">
              Let's talk about your{" "}
              <span className="text-[#006828]">healthcare operations</span>
            </h1>
            <p className="font-['Geist',sans-serif] font-medium text-sm sm:text-base text-black/50 leading-relaxed max-w-[500px] mx-auto">
              Whether you're running a single clinic or a multi-location
              healthcare brand, we'd love to show you how Zavis can help.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Left - Info */}
            <AnimatedSection className="w-full lg:w-[40%]" direction="left">
              <div className="space-y-5 mb-8">
                {[
                  { icon: MapPin, title: "Visit Us", lines: ["Dubai, United Arab Emirates"] },
                  { icon: Mail, title: "Email", lines: ["hello@zavis.ai"] },
                  { icon: Phone, title: "Phone", lines: ["+971 4 123 4567"] },
                  { icon: Clock, title: "Business Hours", lines: ["Sun – Thu: 9am – 6pm GST"] },
                ].map((c, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#006828]/10 to-[#006828]/5 flex items-center justify-center flex-shrink-0">
                      <c.icon className="w-5 h-5 text-[#006828]" />
                    </div>
                    <div>
                      <p className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[#1c1c1c] mb-0.5">
                        {c.title}
                      </p>
                      {c.lines.map((line, j) => (
                        <p key={j} className="font-['Geist',sans-serif] font-medium text-sm text-black/45">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-b from-black/10 to-transparent rounded-[20px] blur-sm" />
                <div className="relative rounded-2xl overflow-hidden ring-1 ring-black/10">
                  <ImageWithFallback
                    src="/assets/shared-dubai-office.png"
                    alt="Zavis office in Dubai"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </AnimatedSection>

            {/* Right - Form */}
            <AnimatedSection className="w-full lg:w-[60%]" direction="right">
              {submitted ? (
                <div className="bg-white rounded-2xl p-8 sm:p-12 border border-black/[0.06] text-center shadow-sm">
                  <div className="w-16 h-16 rounded-full bg-[#006828]/10 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-8 h-8 text-[#006828]" />
                  </div>
                  <h3 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-2xl text-[#1c1c1c] mb-3">
                    Thank You!
                  </h3>
                  <p className="font-['Geist',sans-serif] font-medium text-sm text-black/45 mb-6">
                    We've received your message. A member of our team will get
                    back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", company: "", phone: "", message: "" });
                    }}
                    className="text-[#006828] font-['Geist',sans-serif] font-medium text-sm underline hover:text-[#004d1c] transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-white rounded-2xl p-6 sm:p-8 border border-black/[0.06] shadow-sm"
                >
                  <h3 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-xl sm:text-2xl text-[#1c1c1c] mb-6">
                    Book a Demo
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label htmlFor="contact-name" className="block font-['Geist',sans-serif] font-medium text-sm text-black/60 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-black/10 bg-[#f8f8f6]/40 font-['Geist',sans-serif] text-sm focus:outline-none focus:ring-2 focus:ring-[#006828]/20 focus:border-[#006828]/40 transition-all"
                        placeholder="Dr. Sarah Ahmed"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block font-['Geist',sans-serif] font-medium text-sm text-black/60 mb-1.5">
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-black/10 bg-[#f8f8f6]/40 font-['Geist',sans-serif] text-sm focus:outline-none focus:ring-2 focus:ring-[#006828]/20 focus:border-[#006828]/40 transition-all"
                        placeholder="sarah@clinic.ae"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label htmlFor="contact-company" className="block font-['Geist',sans-serif] font-medium text-sm text-black/60 mb-1.5">
                        Company / Clinic *
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        required
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-black/10 bg-[#f8f8f6]/40 font-['Geist',sans-serif] text-sm focus:outline-none focus:ring-2 focus:ring-[#006828]/20 focus:border-[#006828]/40 transition-all"
                        placeholder="Smile Dental Clinic"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block font-['Geist',sans-serif] font-medium text-sm text-black/60 mb-1.5">
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-black/10 bg-[#f8f8f6]/40 font-['Geist',sans-serif] text-sm focus:outline-none focus:ring-2 focus:ring-[#006828]/20 focus:border-[#006828]/40 transition-all"
                        placeholder="+971 50 123 4567"
                      />
                    </div>
                  </div>

                  <div className="mb-6">
                    <label htmlFor="contact-message" className="block font-['Geist',sans-serif] font-medium text-sm text-black/60 mb-1.5">
                      Tell us about your needs
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-black/10 bg-[#f8f8f6]/40 font-['Geist',sans-serif] text-sm focus:outline-none focus:ring-2 focus:ring-[#006828]/20 focus:border-[#006828]/40 transition-all resize-none"
                      placeholder="How many locations? Which EMR? What's your biggest bottleneck?"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-black text-white py-3.5 rounded-full font-['Bricolage_Grotesque',sans-serif] font-medium hover:bg-gray-800 transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Request Demo
                      </>
                    )}
                  </button>

                  <p className="mt-4 font-['Geist',sans-serif] font-medium text-xs text-black/25 text-center">
                    We typically respond within 24 hours. Your data stays private.
                  </p>
                </form>
              )}
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="max-w-[600px] mx-auto text-center">
            <h2 className="font-['Bricolage_Grotesque',sans-serif] font-medium text-[24px] sm:text-[32px] lg:text-[36px] leading-[1.1] text-black tracking-tight mb-4">
              Prefer to chat directly?
            </h2>
            <p className="font-['Geist',sans-serif] font-medium text-sm text-black/45 mb-8">
              Reach out on WhatsApp for a quick conversation about how Zavis
              fits your practice.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-3.5 rounded-full font-['Bricolage_Grotesque',sans-serif] font-medium hover:bg-[#20bd5a] transition-all shadow-md"
            >
              Chat on WhatsApp
            </a>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
}
