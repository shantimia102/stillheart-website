import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from "react-helmet";
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import MeetMeAccordion from "@/components/MeetMeAccordion";


const About = () => {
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

    document.querySelectorAll(".fade-in-section").forEach((section) => {
      if (observerRef.current) observerRef.current.observe(section);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F6] font-body">
      <Helmet>
        <title>About Cara Mueller | AHPRA Registered Psychologist | Online Therapy Australia</title>
        <meta name="description" content="Meet Cara Mueller, Australian (AHPRA) registered psychologist with experience offering online therapy sessions integrating psychology, mindfulness, Advaita Vedanta, and conscious living practices." />
        <meta name="keywords" content="Cara Mueller psychologist, AHPRA registered psychologist, online psychologist Australia, spiritual psychologist, Advaita Vedanta therapy, mindfulness therapist, Western Australia psychologist, expat therapist, telehealth psychology" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="About Cara Mueller | AHPRA Registered Psychologist" />
        <meta property="og:description" content="AHPRA registered psychologist offering online therapy integrating psychology with mindfulness and Eastern philosophy." />
        <meta property="og:type" content="profile" />
        <meta property="og:url" content="https://stillheart.space/about" />
        <meta property="og:image" content="https://stillheart.space/OG-image.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Cara Mueller - Online Psychologist - Find peace within" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About Cara Mueller | AHPRA Registered Psychologist" />
        <meta name="twitter:description" content="AHPRA registered psychologist offering online therapy across Australia." />
        <meta name="twitter:image" content="https://stillheart.space/OG-image.png" />
        <meta name="twitter:image:alt" content="Cara Mueller Psychologist logo" />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Cara Mueller",
            "jobTitle": "Psychologist",
            "url": "https://stillheart.space/about",
            "image": "https://stillheart.space/Cara-bio.png",
            "worksFor": {
              "@type": "Organization",
              "name": "Still Heart Psychology"
            },
            "knowsAbout": [
              "Psychology",
              "Mindfulness",
              "Advaita Vedanta",
              "Relationship Support",
              "Spiritual Integration",
              "Conscious Living"
            ],
            "hasCredential": "AHPRA Registered Psychologist"
          })}
        </script>
      </Helmet>
      
      <Navigation />
      
      {/* Hero Banner - Consistent with other pages */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center will-change-transform"
          style={{ 
            backgroundImage: "url('/donkeys.webp')",
            transform: 'translateZ(0)'
          }}
        >
          <div className="absolute inset-0 bg-[#F5F1E8]/80 pointer-events-none" />
        </div>
        
        <div className="relative z-10 text-center px-6 md:px-8 fade-in-on-load">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-amalfi text-[#595643] leading-tight mb-3">
            Pleased to meet you
          </h1>
        </div>
      </section>


      {/* Bio Section */}
      <section className="py-20 md:py-24 bg-[#FAF9F6] fade-in-section">
        <div className="max-w-5xl mx-auto px-6 md:px-8">

          {/* Name + Title centered at the top */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-amalfi text-[#A98786] mb-2">
              Cara Mueller
            </h2>
            <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-[#8C8779]">
              PSYCHOLOGIST
            </p>
          </div>

          {/* Intro full-width */}
          <div className="text-[#595643] leading-relaxed text-[15px] md:text-base space-y-5 mb-10 md:mb-12">
            <p>
              Cara is an Australian (AHPRA) registered psychologist with experience
              offering sessions for individuals, couples and families.
            </p>
          </div>

          {/* Image + text in columns */}
          <div className="grid grid-cols-1 md:grid-cols-[350px_1fr] lg:grid-cols-[400px_1fr] gap-10 md:gap-14 items-start">
            {/* Photo with hover effect */}
            <div className="flex justify-center md:justify-start group">
              <div className="w-64 h-80 md:w-80 md:h-96 lg:w-96 lg:h-[420px] overflow-hidden mx-auto relative">
                <img
                  src="/Cara-bio.png"
                  alt="Cara Mueller, AHPRA registered psychologist"
                  className="w-full h-full object-cover"
                  style={{
                    filter: "sepia(0.15) brightness(1.05) saturate(0.9)",
                  }}
                />
                <div className="absolute inset-0 bg-[#FAF9F6]/0 pointer-events-none"></div>
              </div>
            </div>

            {/* Text beside and under the image */}
            <div className="space-y-5 text-[#595643] leading-relaxed text-[15px] md:text-base">
              <p>
                In sessions, you are invited to pause and explore what’s been shaping your inner world - your thoughts, emotions, patterns, and ways of relating.
                Cara works with you to develop a steadier perspective, so experiences that once felt overwhelming or defining can be better understood so you can live with greater calm, clarity, and authenticity.
              </p>

              <p className="font-semibold text-[#A98786]">
                People often use this space to:
              </p>

              <ul className="space-y-3 ml-4 md:ml-6 text-[#595643] list-none">
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 mt-1">•</span>
                  <span>Explore ways to find steadiness and perspective amidst uncertainty</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 mt-1">•</span>
                  <span>Explore ways to express themselves more authentically and confidently</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 mt-1">•</span>
                  <span>Reflect on what matters most and how they want to live</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 mt-1">•</span>
                  <span>Build deeper, more meaningful relationships</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 mt-1">•</span>
                  <span>Relate to all parts of themselves with greater understanding, acceptance, and compassion</span>
                </li>
              </ul>
              
            </div>
          </div>

          {/* Closing text full-width */}
          <div className="mt-10 md:mt-12 space-y-5 text-[#595643] leading-relaxed text-[15px] md:text-base">
            
            <p>
              Cara's approach is warm, steady, and attentive - offering both presence and thoughtful guidance while meeting each person where they are. Her work is informed by evidence-based psychology, Advaita Vedānta, yoga, and experience with contemplative practices.
            </p>

            <p>
              Working online allows Cara to offer continuity and flexibility of care while living in alignment with her values. She is often overseas, which means her services are not eligible for Australian Medicare rebates. Fees are kept accessible for deeper, ongoing work.
            </p>
          </div>
        </div>
      </section>

      <MeetMeAccordion />

{/* Pull Quote - Video background */}
<section className="py-24 md:py-32 fade-in-section relative overflow-hidden">
  {/* Video background */}
  <video
    className="absolute inset-0 w-full h-full object-cover"
    autoPlay
    muted
    loop
    playsInline
    preload="metadata"
  >
    <source src="/lotus-vid.mp4" type="video/mp4" />
  </video>

  {/* Overlay to improve text contrast */}
  <div className="absolute inset-0 bg-[#F5F1E8]/75 md:bg-[#F5F1E8]/70" />

  {/* Optional subtle vignette for extra readability */}
  <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/15 via-black/10 to-black/15" />

  <div className="container mx-auto px-6 md:px-12 max-w-3xl relative z-10">
    <p className="text-xl md:text-2xl lg:text-3xl text-center text-[#595643] leading-relaxed font-serif italic">
      Within the quiet of your own heart, you can find rest, clarity, and a gentle strength to meet whatever comes.
    </p>
  </div>
</section>

<Footer />


      <style>{`
        /* Fade-in animations */
        .fade-in-section {
          opacity: 0;
          transition: opacity 1.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .fade-in-visible {
          opacity: 1;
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

        @media (prefers-reduced-motion: reduce) {
          .fade-in-on-load {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
};

export default About;