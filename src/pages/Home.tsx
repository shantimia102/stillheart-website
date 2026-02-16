import { Helmet } from "react-helmet";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useEffect, useRef } from "react";

const Home = () => {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("fade-in-visible");
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -80px 0px" }
    );

    const sections = document.querySelectorAll(".fade-in-section");
    sections.forEach((section) => observerRef.current?.observe(section));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white font-body">
      <Helmet>
        <title>Still Heart | Online Psychology</title>
        <meta
          name="description"
          content="Still Heart is an online psychology practice offering individual therapy, relationship support, and contemplative integration. AHPRA registered psychologist."
        />
        <meta property="og:title" content="Still Heart | Online Psychology" />
        <meta
          property="og:description"
          content="Online psychology offering individual therapy, relationship support, and contemplative integration."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://stillheart.space/" />
        <meta property="og:image" content="https://stillheart.space/OG-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <Navigation />

      {/* Hero Section - Enhanced with fade-in animation */}
<section className="h-[75vh] sm:h-[85vh] md:h-screen relative flex flex-col overflow-hidden">
  {/* Background images */}
  <div className="absolute inset-0">
    {/* Mobile image */}
    <div
      className="absolute inset-0 bg-cover bg-[center_top] md:bg-center md:hidden"
      style={{ backgroundImage: "url('/hero-image-mobile.webp')" }}
    />
    
    {/* Desktop image - FIXED */}
    <img
      src="/hero-image.webp"
      alt="Still Heart Psychology"
      className="absolute inset-0 w-full h-full object-cover hidden md:block"
    />
    
    {/* Overlay */}
    <div className="absolute inset-0 bg-white/45 md:bg-white/50 pointer-events-none" />
  </div>

        {/* Hero content with fade-in */}
        <div className="relative z-10 flex flex-col flex-1 justify-between items-center px-6 pt-28 md:pt-32 lg:pt-36 pb-12 md:pb-16">
          <div className="text-center">
            <p className="text-xs md:text-sm tracking-[0.2em] uppercase text-[#4A4738] mb-2">
              Still Heart &bull; Online Psychology
            </p>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif text-[#4A4738] mb-4 leading-[1.2]">
              Find peace within
            </h1>
          </div>

          <a
            href="/contact"
            className="px-8 py-3 rounded-md bg-[#F5F1E8] text-[#3b3529] uppercase tracking-[0.18em] text-xs md:text-sm font-medium shadow-md shadow-black/10 hover:bg-white hover:shadow-lg hover:shadow-black/15 transition-all duration-300 inline-block"
          >
            Request a Session
          </a>
        </div>
      </section>

      {/* Intro paragraph - Redesigned with soft gradient and subtle animation */}
      <section className="py-20 md:py-24 bg-gradient-to-br from-[#F5F3EE] via-[#F8F6F2] to-[#FAF8F4] fade-in-section relative overflow-hidden">
        {/* Subtle animated gradient overlay */}
        <div className="absolute inset-0 opacity-30 animate-gradient-shift"></div>
        
        <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
          <p className="text-xl md:text-2xl text-center text-[#595643] font-serif leading-relaxed md:leading-loose">
            Online psychology for adults seeking support with{" "}
            <span className="italic text-[#A98786]">everyday struggles</span> or{" "}
            <span className="italic text-[#A98786]">deeper inner work</span>.
          </p>

          <p className="mt-8 text-base md:text-lg text-center text-[#595643]/90 leading-relaxed max-w-3xl mx-auto">
            Whether managing{" "}
            <span className="italic">anxiety</span>,{" "}
            <span className="italic">depression</span>,{" "}
            <span className="italic">trauma</span>, or{" "}
            <span className="italic">relationship patterns</span>, or reflecting on{" "}
            <span className="italic">life</span>,{" "}
            <span className="italic">purpose</span>, and{" "}
            <span className="italic">spirituality</span> - sessions create space for{" "}
            <span className="font-medium text-[#A98786]">clarity</span>,{" "}
            <span className="font-medium text-[#A98786]">acceptance</span>, and{" "}
            <span className="font-medium text-[#A98786]">meaningful change</span>.
          </p>
        </div>
      </section>

      {/* Welcome Section - Image aligned with text bottom on desktop */}
      <section className="pt-20 md:pt-24 pb-16 md:pb-20 bg-white fade-in-section">
        <div className="container mx-auto px-6 md:px-12 lg:px-20 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-end">
            {/* Image column - taller, aligned to bottom */}
            <div className="relative overflow-hidden h-[320px] md:h-[540px] group">
              <img
                src="/intro.webp"
                alt="Peaceful warm inviting cosy chair by the window with soft sunlight"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[#FAF9F6]/20 pointer-events-none"></div>
            </div>

            {/* Text column */}
            <div className="space-y-6 text-[#595643] text-[15px] md:text-base leading-relaxed">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-amalfi text-[#A98786] leading-tight mb-8">
                Welcome
              </h2>

              <p>
                Here, you can put down all the{" "}
                <span className="italic">roles</span>,{" "}
                <span className="italic">pressures</span>,{" "}
                <span className="italic">beliefs</span> and{" "}
                <span className="italic">expectations</span>.{" "}
                <span className="font-semibold text-[#A98786]">This is a space to breathe, to be</span> - exactly as you are.
              </p>

              <p>
                You do not need to have anything figured out.{" "}
                <span className="font-semibold text-[#A98786]">You just need to begin.</span>{" "}
                The rest will become clearer when you're given the time, space and support to pause and be present.
              </p>

              <p>
                Still Heart Psychology offers online support for adults working with{" "}
                <span className="font-semibold text-[#A98786]">anxiety</span>,{" "}
                <span className="font-semibold text-[#A98786]">depression</span>,{" "}
                <span className="font-semibold text-[#A98786]">trauma</span>,{" "}
                <span className="font-semibold text-[#A98786]">relationship patterns</span>,{" "}
                <span className="font-semibold text-[#A98786]">life transitions</span>, and{" "}
                <span className="font-semibold text-[#A98786]">questions of meaning and spirituality</span>.{" "}
                The approach integrates evidence-based, trauma-informed psychology with contemplative wisdom -{" "}
                <span className="italic">not to fix you</span>, but to create safety and space to work at the root of what you’re facing.
              </p>

              <p>
                Sometimes, the first step is the hardest.{" "}
                <span className="font-semibold text-[#A98786]">When you are ready, reach out.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who I work with */}
      <section className="py-20 md:py-24 bg-[#FAF9F6] fade-in-section">
        <div className="max-w-3xl mx-auto px-6 md:px-12">
          <p className="text-[11px] md:text-xs tracking-[0.26em] uppercase text-[#A98786]/70 mb-5 text-center">
            Who I Work With
          </p>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-amalfi text-[#A98786] mb-10 text-center">
            You are welcome here
          </h2>

          <p className="text-[15px] md:text-base leading-relaxed text-[#595643] mb-6">
            I work with adults who are feeling the weight of everyday life or an inner pull toward deeper change.
          </p>

          <p className="text-[15px] md:text-base leading-relaxed text-[#595643] mb-4">
            This may include those who:
          </p>

          <ul className="space-y-3 text-[15px] md:text-base leading-relaxed text-[#595643] mb-8 ml-1">
            <li className="flex items-start gap-3">
              <span className="text-[#A98786]/60 mt-1.5 text-xs">&#9679;</span>
              <span>Feel anxious, low, or overwhelmed and want steadier ground.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#A98786]/60 mt-1.5 text-xs">&#9679;</span>
              <span>Notice painful or repeating patterns in relationships.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#A98786]/60 mt-1.5 text-xs">&#9679;</span>
              <span>Are navigating grief, illness, or significant life transitions.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#A98786]/60 mt-1.5 text-xs">&#9679;</span>
              <span>Live with the effects of past trauma and are seeking safety and integration.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#A98786]/60 mt-1.5 text-xs">&#9679;</span>
              <span>Are curious about how therapy can sit alongside contemplative or spiritual practice.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[#A98786]/60 mt-1.5 text-xs">&#9679;</span>
              <span>Sense that "something isn't right" or "something is missing," even if it's hard to name.</span>
            </li>
          </ul>

          <p className="text-[15px] md:text-base leading-relaxed text-[#595643] italic">
            You do not need to fit a particular box. If you recognise yourself in even a part of this, you are welcome here.
          </p>
        </div>
      </section>

      {/* Quote section - Still and grounded with paper texture */}
      <section className="py-24 md:py-32 bg-white fade-in-section relative overflow-hidden">
        {/* Paper texture background - stays still as page scrolls */}
        <div 
          className="absolute inset-0 opacity-40 bg-cover bg-center"
          style={{
            backgroundImage: `url('/paper.webp')`,
            backgroundAttachment: 'fixed'
          }}
        />
        
        <div className="relative container mx-auto px-6 md:px-12 max-w-4xl text-center">
          <div className="mx-auto max-w-3xl">
            <blockquote className="text-xl md:text-2xl lg:text-3xl text-[#595643] leading-relaxed font-serif italic">
              In the quiet seeing of what you are, the need to become anything falls away.
            </blockquote>
          </div>
        </div>
      </section>

      {/* Offerings */}
      <section className="py-20 md:py-28 bg-white fade-in-section">
        <div className="container mx-auto px-6 md:px-10 max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-amalfi text-center text-[#A98786] tracking-tight mb-8">
            Offerings
          </h2>

          <p className="text-base md:text-lg text-[#595643] leading-relaxed max-w-2xl mx-auto text-center mb-16 md:mb-20">
            Thoughtful, evidence-based support for individuals, couples, and those integrating
            contemplative practice into daily life.
          </p>

          <div className="grid gap-8 md:gap-8 lg:gap-10 md:grid-cols-3">
            {/* Individual Support */}
            <article className="bg-[#FAF9F6] p-6 md:p-7 flex flex-col items-center text-center shadow-sm hover:shadow-lg transition-all duration-700">
              <div className="relative w-full mx-auto mb-6 group">
                <div className="overflow-hidden">
                  <img
                    src="/individual-therapy-home.webp"
                    alt="Individual psychology therapy"
                    className="w-full h-64 md:h-72 object-cover transform transition-transform duration-1000 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#FAF9F6]/30 to-transparent pointer-events-none" />
              </div>

              <div className="mb-4">
                <h3 className="text-lg md:text-xl font-amalfi text-[#A98786] mb-2 whitespace-nowrap">
                  Individual Support
                </h3>
              </div>

              <p className="text-[#595643] text-sm md:text-[15px] leading-relaxed mb-6">
                One-to-one sessions to explore patterns, beliefs, and habits that shape your
                experience, supporting steadiness, authenticity, and a clearer sense of self.
              </p>

              <a
                href="/offerings#individual-support"
                className="mt-auto inline-flex items-center text-[#A98786] text-xs uppercase tracking-[0.16em] hover:text-[#8C8779] transition-colors duration-300 font-medium"
              >
                Learn More <span className="ml-2">→</span>
              </a>
            </article>

            {/* Spiritual Integration */}
            <article className="bg-[#FAF9F6] p-6 md:p-7 flex flex-col items-center text-center shadow-sm hover:shadow-lg transition-all duration-700">
              <div className="relative w-full mx-auto mb-6 group">
                <div className="overflow-hidden">
                  <img
                    src="/white-lotus.webp"
                    alt="Spiritual integration and therapy"
                    className="w-full h-64 md:h-72 object-cover transform transition-transform duration-1000 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#FAF9F6]/30 to-transparent pointer-events-none" />
              </div>

              <div className="mb-4">
                <h3 className="text-lg md:text-xl font-amalfi text-[#A98786] mb-2 whitespace-nowrap">
                  Spiritual Integration
                </h3>
              </div>

              <p className="text-[#595643] text-sm md:text-[15px] leading-relaxed mb-6">
                Support for weaving contemplative or spiritual practice into everyday life, allowing
                insight and devotion to sit alongside ordinary responsibilities.
              </p>

              <a
                href="/offerings#spiritual-support"
                className="mt-auto inline-flex items-center text-[#A98786] text-xs uppercase tracking-[0.16em] hover:text-[#8C8779] transition-colors duration-300 font-medium"
              >
                Learn More <span className="ml-2">→</span>
              </a>
            </article>

            {/* Relationship Support */}
            <article className="bg-[#FAF9F6] p-6 md:p-7 flex flex-col items-center text-center shadow-sm hover:shadow-lg transition-all duration-700">
              <div className="relative w-full mx-auto mb-6 group">
                <div className="overflow-hidden">
                  <img
                    src="/couples-therapy-home.webp"
                    alt="Relationship therapy and support"
                    className="w-full h-64 md:h-72 object-cover transform transition-transform duration-1000 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#FAF9F6]/30 to-transparent pointer-events-none" />
              </div>

              <div className="mb-4">
                <h3 className="text-lg md:text-xl font-amalfi text-[#A98786] mb-2 whitespace-nowrap">
                  Relationship Support
                </h3>
              </div>

              <p className="text-[#595643] text-sm md:text-[15px] leading-relaxed mb-6">
                For individuals and couples who wish to relate with more honesty and care, gently
                working with repeating relational patterns.
              </p>

              <a
                href="/offerings#relationship-support"
                className="mt-auto inline-flex items-center text-[#A98786] text-xs uppercase tracking-[0.16em] hover:text-[#8C8779] transition-colors duration-300 font-medium"
              >
                Learn More <span className="ml-2">→</span>
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* How it works - Improved spacing and aligned text */}
      <section className="py-24 md:py-32 bg-[#FAF9F6] fade-in-section">
        <div className="container mx-auto max-w-5xl px-6 md:px-10 text-center">
          <p className="text-[11px] md:text-xs tracking-[0.26em] uppercase text-[#A98786]/70 mb-5">
            HOW IT WORKS
          </p>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-amalfi text-[#A98786] mb-16 md:mb-20">
            Online sessions from your own space
          </h2>

          <div className="grid md:grid-cols-3 gap-12 md:gap-10 mb-16 text-left md:text-center">
            <div className="flex flex-col">
              <h3 className="text-sm md:text-base font-semibold tracking-[0.18em] uppercase text-[#A98786] mb-4 min-h-[2.5rem] flex items-center justify-start md:justify-center">
                1. Send a request
              </h3>
              <p className="text-sm md:text-base text-[#595643]/80 leading-relaxed">
                Use the enquiry form to let me know the type of session you are seeking, along with a few days and times that may work for you.
              </p>
            </div>

            <div className="flex flex-col">
              <h3 className="text-sm md:text-base font-semibold tracking-[0.18em] uppercase text-[#A98786] mb-4 min-h-[2.5rem] flex items-center justify-start md:justify-center">
                2. Booking confirmation
              </h3>
              <p className="text-sm md:text-base text-[#595643]/80 leading-relaxed">
                I will review your request and be in touch by email to confirm a session time. Once confirmed, you will receive the secure link for your online session.
              </p>
            </div>

            <div className="flex flex-col">
              <h3 className="text-sm md:text-base font-semibold tracking-[0.18em] uppercase text-[#A98786] mb-4 min-h-[2.5rem] flex items-center justify-start md:justify-center">
                3. Join your session
              </h3>
              <p className="text-sm md:text-base text-[#595643]/80 leading-relaxed">
                On the day, click the link in your email to enter the secure telehealth portal. From the comfort of your own space, we explore what matters most to you.
              </p>
            </div>
          </div>

          <a
            href="/contact"
            className="inline-flex items-center px-8 py-3 rounded-md bg-[#A98786] text-white uppercase tracking-[0.18em] text-xs md:text-sm font-medium shadow-md shadow-black/10 hover:bg-[#8F706F] hover:shadow-lg hover:shadow-black/15 transition-all duration-300"
          >
            Request a Session
          </a>
        </div>
      </section>

      <Footer />

      <style>{`
        /* Fade-in animations */}
        .fade-in-section {
          opacity: 0;
          transition: opacity 1.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .fade-in-visible {
          opacity: 1;
        }

        /* Hero fade-in */
        .hero-fade-in {
          animation: heroFadeIn 1.5s cubic-bezier(0.4, 0, 0.2, 1) 0.3s both;
        }
        @keyframes heroFadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Gradient shift animation for intro section */
        .animate-gradient-shift {
          animation: gradientShift 15s ease-in-out infinite;
        }
        @keyframes gradientShift {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.4; }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-fade-in,
          .animate-gradient-shift {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;