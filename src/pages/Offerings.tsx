import { useEffect, useRef } from 'react';
import { Helmet } from "react-helmet";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CustomButton from "@/components/ui/custom-button";

const Offerings = () => {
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
        <title>Therapy Offerings | Still Heart Psychology | Online Psychologist Australia</title>
        <meta name="description" content="Individual therapy, relationship support, and spiritual integration. AHPRA registered psychologist offering online therapy across Australia." />
      </Helmet>
      
      <Navigation />
      
      {/* Hero Section - Full Screen with subtle parallax */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center will-change-transform"
          style={{ 
            backgroundImage: "url('/offerings-hero.webp')",
            transform: 'translateZ(0)'
          }}
        >
          <div className="absolute inset-0 bg-[#F5F1E8]/70 pointer-events-none" />
        </div>

        <div className="relative z-10 px-6 fade-in-on-load">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-amalfi text-center text-[#595643] tracking-tight">
            Offerings
          </h1>
        </div>
      </section>

      {/* Individual Therapy */}
      <section id="individual-support" className="py-24 md:py-32 bg-white">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl">
          <div className="fade-in-element text-center mb-16 md:mb-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-amalfi text-[#A98786] mb-4">
              Individual Support
            </h2>
            <div className="w-16 h-px bg-[#A98786]/30 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
            {/* Left: Image */}
            <div className="fade-in-element relative overflow-hidden h-[450px] md:h-[520px] group">
              <img
                src="/individual-therapy.webp"
                alt="Individual therapy sessions"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#FAF9F6]/30 pointer-events-none"></div>
            </div>
            
            {/* Right: Text */}
            <div className="fade-in-element space-y-5 text-[15px] md:text-base text-[#595643] leading-relaxed">
              <p className="font-medium text-[#A98786]">
                Therapy is a process of gently dis-covering who you really are
              </p>
              
              <p>
                Beneath patterns of anxiety, perfectionism, or self-criticism, there is often a quiet sense that something isn't quite aligned. These sessions offer space to pause, notice what's happening beneath the surface, and begin to relate to yourself and your life in new ways.
              </p>

              <p>
                We often seek peace in things we can't control - achievements, relationships, changing circumstances. Therapy helps you discover that steadiness comes not from controlling life, but from how you relate to whatever arises.
              </p>
              
              <p className="font-medium pt-2">Through this work, you may begin to:</p>
              <ul className="space-y-3 list-none pl-0">
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 mt-1">•</span>
                  <span>Live with greater authenticity and alignment with what matters to you</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 mt-1">•</span>
                  <span>Build relationships where you can be more fully yourself</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 mt-1">•</span>
                  <span>Navigate challenges with more steadiness - finding calm even when life is hard</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 mt-1">•</span>
                  <span>Reconnect with who you actually are underneath the roles</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Full-width closing text */}
          <div className="fade-in-element mt-8 md:mt-10 space-y-5 text-[15px] md:text-base text-[#595643] leading-relaxed max-w-5xl mx-auto">
            <p>
              A key part of this work is gently questioning the stories you've learned about who you need to be. Therapy offers a place to put the masks down, explore old patterns with curiosity rather than judgement, and to experiment with being more fully yourself in a steady, reflective space.
            </p>

            <p className="italic text-center text-[#8C8779]">
              This is gradual, depth-oriented work - a process of coming home to yourself, one step at a time.
            </p>
          </div>

          <div className="fade-in-element mt-16 text-center">
            <CustomButton variant="therapy" size="sm" href="/contact">
              REQUEST A SESSION
            </CustomButton>
          </div>
        </div>
      </section>

      {/* Spiritual Integration - WITH LOTUS VIDEO OPTION */}
      <section id="spiritual-support" className="py-24 md:py-32 bg-white relative">
        {/* OPTION: Add video background here if you want
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/lotus-video.mp4" type="video/mp4" />
          </video>
        </div>
        */}
        
        <div className="container mx-auto px-6 md:px-12 max-w-6xl relative z-10">
          <div className="fade-in-element text-center mb-16 md:mb-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-amalfi text-[#A98786] mb-4">
              Spiritual Integration
            </h2>
            <div className="w-16 h-px bg-[#A98786]/30 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
            {/* Left: Image with hover effect */}
            <div className="fade-in-element relative overflow-hidden h-[450px] md:h-[520px] group">
              <img
                src="/white-lotus.webp"
                alt="Spiritual integration and contemplative practice"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#FAF9F6]/25 pointer-events-none"></div>
            </div>
            
            {/* Right: Text */}
            <div className="fade-in-element space-y-5 text-[15px] md:text-base text-[#595643] leading-relaxed">
              <p className="font-medium text-[#A98786]">
                Grounding for spiritual practice and experiences
              </p>
              
              <p>
                Spiritual experiences - through meditation, retreats, or contemplative practice - can bring profound insight. But translating those moments into everyday life can feel disorienting and isolating, especially without grounded space to speak about them.
              </p>
              
              <p className="font-medium pt-2">Together, we can explore:</p>
              <ul className="space-y-3 list-none pl-0">
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 mt-1">•</span>
                  <span>Maintain spiritual practice when life gets busy or demanding</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 mt-1">•</span>
                  <span>Bring teachings off the mat or cushion and into daily life</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 mt-1">•</span>
                  <span>Navigate tension between spiritual ideals and everyday realities</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 mt-1">•</span>
                  <span>Stay grounded while managing work, relationships, and responsibilities</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 mt-1">•</span>
                  <span>Make sense of experiences that don't fit conventional frameworks</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 mt-1">•</span>
                  <span>Explore questions of purpose, devotion, and living in alignment</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Full-width closing text */}
          <div className="fade-in-element mt-8 md:mt-10 space-y-5 text-[15px] md:text-base text-[#595643] leading-relaxed max-w-5xl mx-auto">
            <p>
              These sessions support people engaged in spiritual or contemplative practices who want psychological grounding for what arises - whether integrating peak experiences, maintaining practice when life gets busy, or bringing teachings off the mat or cushion and into daily life.
            </p>

            <p>
              This is a space that welcomes the full range of your experience - the profound and the mundane, the transcendent and the difficult.
            </p>
              
            <p className="italic text-center text-[#8C8779]">
              This is about integration - bringing what you've touched in practice into daily life.
            </p>
          </div>

          <div className="fade-in-element mt-16 text-center">
            <CustomButton variant="therapy" size="sm" href="/contact">
              REQUEST A SESSION
            </CustomButton>
          </div>
        </div>
      </section>

      {/* Elegant Divider */}
      <div className="container mx-auto max-w-4xl px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-[#A98786]/20 to-transparent"></div>
      </div>

      {/* Relationship Support */}
      <section id="relationship-support" className="py-24 md:py-32 bg-white">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl">
          <div className="fade-in-element text-center mb-16 md:mb-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-amalfi text-[#A98786] mb-4">
              Relationship Support
            </h2>
            <div className="w-16 h-px bg-[#A98786]/30 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
            {/* Left: Text */}
            <div className="fade-in-element space-y-5 text-[15px] md:text-base text-[#595643] leading-relaxed order-2 md:order-1">
              <p className="font-medium text-[#A98786]">
                Learning to be yourself in connection
              </p>
              
              <p>
                These sessions are for individuals or couples who want to show up more honestly in relationships - staying grounded in themselves while remaining connected to others.
              </p>
              
              <p>
                The focus is on understanding yourself in relationship: how you connect, where you hold back, what you're ready to express.
              </p>
              
              <p className="font-medium pt-2">This work may be helpful if you want to:</p>
              <ul className="space-y-3 list-none pl-0">
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 mt-1">•</span>
                  <span>Communicate more clearly and authentically, even when it feels vulnerable</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 mt-1">•</span>
                  <span>Stay present in conflict without collapsing, attacking, or disappearing</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 mt-1">•</span>
                  <span>Recognise unhelpful patterns you learned early and find new ways to relate</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 mt-1">•</span>
                  <span>Say what matters without losing yourself or the other person</span>
                </li>
              </ul>
              
              <p>
                Whether you come alone or with a partner, the work is about learning to be more fully yourself while staying connected - speaking your truth, setting boundaries, and allowing intimacy without losing ground.
              </p>

            </div>

            {/* Right: Image with hover effect */}
            <div className="fade-in-element relative overflow-hidden h-[450px] md:h-[520px] group order-1 md:order-2">
              <img
                src="/couple.webp"
                alt="Relationship support and therapy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#FAF9F6]/30 pointer-events-none"></div>
            </div>
          </div>

          {/* Full-width closing text */}
          <div className="fade-in-element mt-4 md:mt-10 space-y-5 text-[15px] md:text-base text-[#595643] leading-relaxed w-full">
          <p>
            While most often for couples, this support extends to all important relationships - family, friendships, or any connection where you want to relate with more honesty and care.
          </p>
          </div>

          {/* Full-width closing text */}
          <div className="fade-in-element mt-8 md:mt-10 space-y-4 max-w-5xl mx-auto">
            <p className="italic text-center text-[#8C8779] text-[15px] md:text-base leading-relaxed">
              This is not about fixing your relationships. It's about changing how you show up in them.
            </p>
            
          </div>

          <div className="fade-in-element mt-16 text-center">
            <CustomButton variant="therapy" size="sm" href="/contact">
              REQUEST A SESSION
            </CustomButton>
          </div>
        </div>
      </section>

      {/* Elegant Divider */}
      <div className="container mx-auto max-w-4xl px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-[#A98786]/20 to-transparent"></div>
      </div>


      {/* Section Break - Additional Support */}
<section className="pt-20 md:pt-24 pb-16 md:pb-20 bg-[#FAF9F6]">
  <div className="container mx-auto px-6 max-w-4xl text-center">
    <div className="w-12 h-px bg-[#A98786]/30 mx-auto mb-8"></div>
    <h2 className="text-2xl md:text-3xl font-amalfi text-[#A98786] mb-6">
      Additional Areas of Support
    </h2>
    <p className="text-base text-[#8C8779]">
      Within the scope of general psychological support, there is also room for tender conversations around experiences that can be hard to hold alone.
    </p>
  </div>
</section>

      {/* Mortality & Meaning */}
      <section className="pt-12 md:pt-14 pb-20 md:pb-28 bg-[#FAF9F6]">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl">
          <div className="fade-in-element text-center mb-14">
            <h3 className="text-2xl md:text-3xl font-serif text-[#595643] mb-3">
              Mortality & Meaning
            </h3>
            <div className="w-12 h-px bg-[#A98786]/30 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-[1.6fr_1.4fr] gap-12 md:gap-16 items-start">
            {/* Left: Text */}
            <div className="fade-in-element space-y-5 text-[15px] md:text-base text-[#595643] leading-relaxed">
              <p className="font-medium text-[#8C8779]">
                Support for existential questions about life and death
              </p>
              
              <p>
                This is a space to speak openly about mortality, meaning, fear, and how you want to live - and perhaps die - with greater intention and presence.
              </p>
              
              <p>
                These sessions offer support for people contemplating aging and death, moving through grief or serious illness, or wanting to live more consciously in light of life's impermanence.
              </p>
              
              <p className="font-medium pt-2">Together, we make room to:</p>
              <ul className="space-y-3 list-none pl-0">
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 mt-1">•</span>
                  <span>Explore questions of meaning, values, and what truly matters</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 mt-1">•</span>
                  <span>Find steadiness amidst uncertainty, fear, or loss</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 mt-1">•</span>
                  <span>Have conversations that feel important with yourself and others</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 mt-1">•</span>
                  <span>Meet what arises with less resistance and more acceptance</span>
                </li>
              </ul>
              
              <p>
                This work draws on mindfulness and contemplative perspectives alongside psychological support, creating space for you to be present with whatever is - without needing to fix, fight, or flee from it.
              </p>
            </div>

            {/* Right: Image */}
            <div className="fade-in-element relative overflow-hidden h-[400px] md:h-[480px] group">
              <img
                src="/mortality-image.webp"
                alt="Mortality, meaning, and end of life support"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#FAF9F6]/25 pointer-events-none"></div>
            </div>
          </div>

          <div className="fade-in-element mt-16 text-center">
            <CustomButton variant="therapy" size="sm" href="/contact">
              REQUEST A SESSION
            </CustomButton>
          </div>
        </div>
      </section>

      {/* Elegant Divider */}
      <div className="container mx-auto max-w-4xl px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-[#A98786]/20 to-transparent"></div>
      </div>

      {/* Plant Medicine Preparation & Integration */}
      <section className="py-20 md:py-28 bg-[#FAF9F6]">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl">
          <div className="fade-in-element text-center mb-14">
            <h3 className="text-2xl md:text-3xl font-serif text-[#595643] mb-3">
              Plant Medicine Integration
            </h3>
            <div className="w-12 h-px bg-[#A98786]/30 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
            {/* Left: Image */}
            <div className="fade-in-element relative overflow-hidden h-[400px] md:h-[460px] group">
              <img
                src="/medicine-integration.webp"
                alt="Plant medicine preparation and integration support"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#FAF9F6]/25 pointer-events-none"></div>
            </div>
            
            {/* Right: Text */}
            <div className="fade-in-element space-y-5 text-[15px] md:text-base text-[#595643] leading-relaxed">
              <p className="font-medium text-[#8C8779]">
                Psychological support for transformative experiences
              </p>
              
              <p>
                These sessions offer psychological support for preparing for, or integrating, experiences with plant medicines in legal contexts - helping you approach them with clarity and translate what arises into lasting change.
              </p>
              
              <p>
                <strong>Preparation:</strong> We focus on helping you feel informed, emotionally prepared, and clear about your intentions, so you can approach the experience with clarity, safety and openness.
              </p>
              
              <p>
                <strong>Integration:</strong> This provides a safe, reflective space to make sense of what arose - the insights, emotions, or challenges - and explore how to bring them into your relationships, work, and everyday life in ways that support your wellbeing.
              </p>
              
              <p className="text-sm italic text-[#8C8779] border-l-2 border-[#A98786]/20 pl-4 mt-6">
                Please note: These sessions do not involve the provision of plant medicines, psychedelic-assisted therapy, or recommendations or referrals.
              </p>
            </div>
          </div>
          
          <div className="fade-in-element mt-16 text-center">
            <CustomButton variant="therapy" size="sm" href="/contact">
              REQUEST A SESSION
            </CustomButton>
          </div>
        </div>
      </section>

      {/* Closing Quote Section - Image Background with Ken Burns */}
      <section className="py-32 md:py-40 relative overflow-hidden">
        {/* Background Image with Ken Burns zoom */}
        <div className="absolute inset-0">
          <img 
            src="/feet-sand-h.webp" 
            alt="Taking the next step"
            className="w-full h-full object-cover animate-ken-burns"
          />
          <div className="absolute inset-0 bg-white/75"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 md:px-12 text-center max-w-4xl">
          <blockquote className="text-2xl md:text-3xl lg:text-4xl font-serif italic mb-12 text-[#595643]" style={{ lineHeight: '1.8' }}>
            "When the heart is ready,<br />the next step becomes clear."
          </blockquote>
          <CustomButton variant="therapy" size="sm" href="/contact">
            GET IN TOUCH
          </CustomButton>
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

export default Offerings;