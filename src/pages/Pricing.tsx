import { useEffect, useRef } from 'react';
import { Helmet } from "react-helmet";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const PricingPolicies = () => {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.05,
      rootMargin: '0px 0px -80px 0px'
    };

    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in-visible');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.fade-in-element').forEach((el) => {
      if (observerRef.current) observerRef.current.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white font-body">
      <Helmet>
        <title>Pricing & Policies | Still Heart Psychology</title>
        <meta
          name="description"
          content="Session fees and essential policies for Still Heart Psychology. Transparent pricing for individual therapy, relationship support, and extended sessions with guided practice."
        />
      </Helmet>

      <Navigation />

      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center will-change-transform"
          style={{
            backgroundImage: "url('/pricing-hero.webp')",
            transform: 'translateZ(0)'
          }}
        >
          <div className="absolute inset-0 bg-[#F5F1E8]/70 pointer-events-none" />
        </div>

        <div className="relative z-10 px-6 fade-in-on-load">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-amalfi text-center text-[#595643] tracking-tight">
            Pricing & Policies
          </h1>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 md:py-24 bg-[#FAF9F6]">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl">
          <div className="fade-in-element text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-amalfi text-[#A98786] mb-4">
              Session Fees
            </h2>
            <p className="text-sm text-[#8C8779] max-w-2xl mx-auto">
              All fees in Australian dollars (AUD)
            </p>
          </div>

          {/* Pricing Grid */}
          <div className="grid md:grid-cols-2 gap-10 md:gap-12 max-w-5xl mx-auto mb-16 fade-in-element">
            {/* Therapy (50 mins) */}
            <div className="bg-white p-8 md:p-10 shadow-sm border-2 border-[#A98786]/20">
              <h3 className="text-xl font-amalfi text-[#A98786] mb-3 text-center">
                Therapy
              </h3>
              <p className="text-xs text-center text-[#8C8779] mb-6">
                50-minute sessions
              </p>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-baseline border-b border-[#A98786]/10 pb-3">
                  <span className="text-[#595643] text-sm md:text-base">Individual</span>
                  <span className="text-[#A98786] font-medium text-xl">$130</span>
                </div>

                <div className="flex justify-between items-baseline border-b border-[#A98786]/10 pb-3">
                  <span className="text-[#595643] text-sm md:text-base">Joint</span>
                  <span className="text-[#A98786] font-medium text-xl">$170</span>
                </div>
              </div>

              <div className="space-y-3 text-sm text-[#595643] leading-relaxed">
                <p className="font-medium text-[#A98786]">Joint Sessions</p>
                <p className="text-sm text-[#8C8779] leading-relaxed">
                  Therapy sessions for couples, families, friends etc., exploring relational patterns together.
                </p>
              </div>
            </div>

            {/* Therapy+ (70 mins) */}
            <div className="bg-white p-8 md:p-10 shadow-sm border-2 border-[#A98786]/20">
              <h3 className="text-xl font-amalfi text-[#A98786] mb-3 text-center">
                Therapy +
              </h3>
              <p className="text-xs text-center text-[#8C8779] mb-6">
                70-minute sessions
              </p>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-baseline border-b border-[#A98786]/10 pb-3">
                  <span className="text-[#595643] text-sm md:text-base">Individual</span>
                  <span className="text-[#A98786] font-medium text-xl">$150</span>
                </div>

                <div className="flex justify-between items-baseline border-b border-[#A98786]/10 pb-3">
                  <span className="text-[#595643] text-sm md:text-base">Joint</span>
                  <span className="text-[#A98786] font-medium text-xl">$190</span>
                </div>
              </div>

              <div className="space-y-3 text-sm text-[#595643] leading-relaxed">
                <p className="font-medium text-[#A98786]">
                  Standard therapy + 20 minutes guided practice
                </p>
                <p>
                  Includes tailored meditation, breathwork, body-based awareness, or guided visualisation to help you cultivate presence, process emotions in an embodied way, and anchor insight into daily life.
                </p>
              </div>
            </div>
          </div>

          {/* Essential Information */}
          <div className="max-w-3xl mx-auto space-y-4 text-center fade-in-element mb-16">
            <div className="h-px bg-[#A98786]/20 w-24 mx-auto mb-8"></div>

            <p className="text-sm text-[#595643] leading-relaxed">
              Sessions are conducted online via secure video platform. Available to clients in Australia. May be available internationally where local regulations permit.
            </p>

            <p className="text-sm text-[#595643] leading-relaxed">
              Medicare rebates are not available as Cara is often overseas. Fees are kept accessible to support ongoing deep therapeutic work.
            </p>

          </div>

          {/* Session Policies */}
          <div className="mt-12 pt-8 border-t border-[#A98786]/20 max-w-3xl mx-auto fade-in-element">
            <h3 className="text-xl md:text-2xl font-amalfi text-[#A98786] text-center mb-8">
              Session Policies
            </h3>

            <div className="space-y-6 text-sm text-[#595643] leading-relaxed">
            <div>
                <h4 className="font-medium text-[#A98786] mb-2">Payment</h4>
                <p className="mb-3">
                  Payment is required prior to your scheduled session. This ensures your appointment is confirmed and reserved for you.
                </p>
                <p>
                  Payments can be made via Stripe, PayPal or bank transfer.
                </p>
              </div>

              <div>
                <h4 className="font-medium text-[#A98786] mb-2">Cancellation Policy</h4>
                <p className="mb-3">
                  We understand that unexpected situations can arise. If you need to cancel your appointment:</p>
                <ul className="space-y-2 ml-6">
                  <li className="flex items-start">
                    <span className="text-[#A98786] mr-3 flex-shrink-0">•</span>
                    <span>More than 48 hours in advance, there will be no charge.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#A98786] mr-3 flex-shrink-0">•</span>
                    <span>Within 48 hours, 50% of the session fee will be charged.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#A98786] mr-3 flex-shrink-0">•</span>
                    <span>Within 24 hours, the full session fee will be incurred.</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-medium text-[#A98786] mb-2">Late Attendance</h4>
                <p>
                  We recognise that delays can happen. However, to respect all our clients, we will end your session at the originally scheduled time.
                </p>
              </div>

              <div>
                <h4 className="font-medium text-[#A98786] mb-2">No-Shows</h4>
                <p>
                  If something comes up and you are unable to attend your appointment, we understand. However, we will need to charge the full session fee before you can reschedule.
                </p>
              </div>
          </div>

            {/* Accordion - More Information */}
            <details className="mt-8 bg-white border border-[#A98786]/20 rounded-sm group">
              <summary className="cursor-pointer px-6 py-4 font-medium text-[#A98786] hover:bg-[#FAF9F6] transition-colors flex items-center justify-between">
                <span>Why these policies?</span>
                <svg className="w-5 h-5 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-6 pb-6 pt-2 text-sm text-[#595643] leading-relaxed space-y-4">
                <p>
                  Cancellation fees may seem strict, but they are implemented to maintain a respectful and productive therapeutic environment.
                </p>
                <p className="font-medium">Additionally:</p>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start">
                    <span className="text-[#A98786] mr-3 flex-shrink-0">•</span>
                    <span>Consistent attendance is important for effective therapy. Cancellations can hinder therapeutic outcomes.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#A98786] mr-3 flex-shrink-0">•</span>
                    <span>A psychologist's work with a client does not end at the conclusion of a session; time is dedicated to preparation for each session as well.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#A98786] mr-3 flex-shrink-0">•</span>
                    <span>Like many psychologists, there are a limited number of slots available for clients. When a client cancels at the last minute, it prevents that appointment from being filled with someone else who may need support.</span>
                  </li>
                </ul>
                <p className="italic text-[#8C8779] pt-2">
                  Your cooperation and understanding is appreciated.
                </p>
              </div>
            </details>

            <p className="text-xs text-[#8C8779] text-center mt-8 italic">
              Full terms and conditions are available in our{' '}
              <a href="/terms" className="underline hover:text-[#A98786] transition-colors">
                Terms of Service
              </a>
            </p>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        .fade-in-element {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 1.2s cubic-bezier(0.4, 0, 0.2, 1),
                      transform 1.2s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .fade-in-visible {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }

        /* Hero fade-in animation */
        .fade-in-on-load {
          animation: fadeInUp 1.5s cubic-bezier(0.4, 0, 0.2, 1) 0.3s both;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default PricingPolicies;
