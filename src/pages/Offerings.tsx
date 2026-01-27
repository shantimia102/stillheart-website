import { useEffect } from 'react';
import { Helmet } from "react-helmet";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CustomButton from "@/components/ui/custom-button";

const Offerings = () => {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in-visible');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.fade-in-element').forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F6] font-body">
      <Helmet>
        <title>Therapy Offerings | Still Heart Psychotherapy | Online Psychologist Australia</title>
        <meta name="description" content="Individual therapy, relationship support, and spiritual integration. AHPRA registered psychologist offering online therapy across Australia and worldwide." />
      </Helmet>
      
      <Navigation />
      
      {/* Hero Section - Full Screen */}
<section 
  className="relative h-screen w-full overflow-hidden flex items-center justify-center"
>
  <div 
    className="absolute inset-0 bg-cover bg-center"
    style={{ backgroundImage: "url('/offerings-hero.png')" }}
  >
    {/* Cream overlay */}
    <div className="absolute inset-0 bg-[#F5F1E8]/75 pointer-events-none" />
  </div>

  <div className="relative z-10 px-6">
    <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-center text-[#595643]">
      Offerings
    </h1>
  </div>
</section>


      {/* Individual Therapy */}
      <section id="individual-support" className="py-20">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="fade-in-element opacity-0 transition-opacity duration-1000 text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-amalfi text-[#595643] mb-3">
              Individual Therapy
            </h2>
            <div className="w-24 h-px bg-[#d4c5b9] mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
            {/* Left: Image */}
            <div className="fade-in-element opacity-0 transition-opacity duration-1000 relative overflow-hidden h-[500px]">
              <img
                src="/individual-therapy.jpg"
                alt="Individual Therapy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#FAF9F6]/35 pointer-events-none"></div>
            </div>
            
            {/* Right: Text */}
            <div className="fade-in-element opacity-0 transition-opacity duration-1000 space-y-4 text-[15px] text-gray-600 leading-relaxed font-body">
              <p className="font-bold text-gray-600">
                Therapy is a process of gently dis-covering who you really are
              </p>
              
              <p>
                Beneath patterns of anxiety, perfectionism, or self-criticism, there is a quiet sense of knowing that something isn't quite aligned. These sessions offer a space to pause, notice, and
          begin to move differently.
              </p>

              <p>
                We often seek peace in things that are inherently uncertain - achievements, relationships,
    circumstances beyond our control. Therapy supports the discovery that steadiness does not
    come from controlling life, but from how you relate to whatever arises.
              </p>
              
              <p className="font-medium">Through this work, you may begin to:</p>
              <ul className="space-y-2 list-none">
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 leading-[1.5]">•</span>
                  <span>Live with greater authenticity and alignment with what truly matters to you</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 leading-[1.5]">•</span>
                  <span>Build relationships where you can be more fully yourself</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 leading-[1.5]">•</span>
                  <span>Navigate challenges with more steadiness - finding calm even when life is hard</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 leading-[1.5]">•</span>
                  <span>Reconnect with the quiet sense of who you actually are underneath the roles</span>
                </li>
              </ul>
              
              <p>
    A key part of this work is learning to "unknow yourself". This is a place to put the masks down, to question old stories about who you need to be,
    and to experiment with being more fully yourself in a steady, reflective space.
              </p>

              <p className="italic text-[#8C8779]">
    This is the work of coming home to yourself, one step at a time.
              </p>
      </div>
    </div>

    <div className="fade-in-element opacity-0 transition-opacity duration-1000 mt-12 text-center">
      <CustomButton variant="therapy" size="sm" href="/contact">
        REQUEST A SESSION
      </CustomButton>
    </div>
  </div>
</section>

      {/* Divider Line */}
      <div className="container mx-auto max-w-6xl px-6">
        <div className="border-t border-gray-200"></div>
      </div>

      {/* Relationship Support */}
      <section id="relationship-support"  className="py-20">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="fade-in-element opacity-0 transition-opacity duration-1000 text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-amalfi text-[#595643] mb-3">
              Relationship Support
            </h2>
            <div className="w-24 h-px bg-[#d4c5b9] mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
            {/* Left: Text */}
            <div className="fade-in-element opacity-0 transition-opacity duration-1000 space-y-4 text-[15px] text-gray-600 leading-relaxed font-body order-2 md:order-1">
              <p className="font-bold text-gray-600">
                Learning to be yourself in connection
              </p>
              
              <p>
                These sessions are for individuals or couples who want to show up more honestly in their
          relationships – to stay grounded in themselves while remaining connected to others.
              </p>
              
              <p>
                The focus is on understanding yourself in relationship: how you connect, where you hold back, what you're ready to express more fully.
              </p>
              
              <p className="font-medium">This work may be helpful if you want to:</p>
              <ul className="space-y-2 list-none">
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 leading-[1.5]">•</span>
                  <span>Communicate more clearly and authentically, even when it feels vulnerable</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 leading-[1.5]">•</span>
                  <span>Stay present in conflict without collapsing, attacking, or disappearing</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 leading-[1.5]">•</span>
                  <span>Build relationships where you feel seen, met, and able to be yourself</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 leading-[1.5]">•</span>
                  <span>Learn to speak your truth with care and compassion</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#A98786] mr-3 flex-shrink-0 leading-[1.5]">•</span>
                  <span>Show up more fully without losing yourself in the process</span>
                </li>
              </ul>
              
              <p>
          Together, we explore the beliefs and patterns that shape how you relate - the places you
          compromise yourself, the habits that repeat, and what becomes possible when you bring more
          clarity and care into connection.
        </p>
      </div>
            
            {/* Right: Image */}
      <div className="fade-in-element opacity-0 transition-opacity duration-1000 relative overflow-hidden h-[460px] order-1 md:order-2">
        <img
          src="/couple.jpg"
          alt="Relationship Support"
          className="w-full h-full object-cover"
          style={{ filter: 'sepia(0.2) brightness(1.05) saturate(0.9)' }}
        />
        <div className="absolute inset-0 bg-[#F5F1E8]/30 pointer-events-none" />
      </div>
    </div>

    <div className="fade-in-element opacity-0 transition-opacity duration-1000 mt-12 text-center">
      <CustomButton variant="therapy" size="sm" href="/contact">
        REQUEST A SESSION
      </CustomButton>
    </div>
  </div>
</section>

      {/* Divider Line */}
      <div className="container mx-auto max-w-6xl px-6">
        <div className="border-t border-gray-200"></div>
      </div>

      {/* Spiritual Integration */}
      <section id="spiritual-support" className="py-20">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="fade-in-element opacity-0 transition-opacity duration-1000 text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-amalfi text-[#595643] mb-3">
              Spiritual Integration
            </h2>
            <div className="w-24 h-px bg-[#d4c5b9] mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
            {/* Left: Image */}
            <div className="fade-in-element opacity-0 transition-opacity duration-1000 relative overflow-hidden h-[500px]">
              <img
                src="/therapy-plus.jpg"
                alt="Spiritual Integration"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#FAF9F6]/35 pointer-events-none"></div>
            </div>
            
            {/* Right: Text */}
            <div className="fade-in-element opacity-0 transition-opacity duration-1000 space-y-4 text-[15px] text-gray-600 leading-relaxed font-body">
              <p className="font-bold text-gray-600">
                Psychological support for those on a contemplative or spiritual path
              </p>
              
              <p>
                These sessions offer a space for people engaged in meditation, yoga, spiritual inquiry,
    or periods of significant inner change to reflect on their experience within the
    context of everyday life.
              </p>
              
              <p className="text-[#A98786] font-medium">
                This is psychological therapy that makes room for the spiritual aspects of your life.
              </p>
              
              <p>
    It can be particularly supportive if you wish to maintain your spiritual practice
    but find it difficult to stay connected to it when life feels full or busy.
  </p>

  <p className="font-medium">
    These sessions may be helpful if you are:
  </p>
  <ul className="space-y-2 list-none">
    <li className="flex items-start">
      <span className="text-[#A98786] mr-3 flex-shrink-0 leading-[1.5]">•</span>
      <span>Integrating insights or challenges from retreats, sustained practice, or teachings.</span>
    </li>
    <li className="flex items-start">
      <span className="text-[#A98786] mr-3 flex-shrink-0 leading-[1.5]">•</span>
      <span>Questioning old identities, beliefs, or ways of living as your inner life shifts.</span>
    </li>
    <li className="flex items-start">
      <span className="text-[#A98786] mr-3 flex-shrink-0 leading-[1.5]">•</span>
      <span>Trying to honour your practice while navigating the demands of work, family, and daily life.</span>
    </li>
  </ul>
              
              <p>
                Sessions focus on supporting your wellbeing and capacity to navigate your experience with greater steadiness and clarity - both in practice and in the busyness of daily living.
              </p>
            </div>
          </div>
          
          {/* CTA Button - Centered at bottom */}
          <div className="fade-in-element opacity-0 transition-opacity duration-1000 mt-12 text-center">
            <CustomButton variant="therapy" size="sm" href="/contact">
              REQUEST A SESSION
            </CustomButton>
          </div>
        </div>
      </section>

      {/* Divider Line */}
      <div className="container mx-auto max-w-6xl px-6">
        <div className="border-t border-gray-200"></div>
      </div>

{/* Additional Areas Section Header */}
<section  id="additional-support" className="py-16">
  <div className="container mx-auto px-6 max-w-4xl text-center">
    <h2 className="text-2xl md:text-3xl font-amalfi text-[#595643] mb-2 md:mb-4">
      Additional Areas of Support
    </h2>

    <p className="text-[13px] text-[#8C8779] uppercase tracking-[0.16em] mt-6 md:mt-8 mb-4">
      Offered within the scope of general psychological support
    </p>
  </div>
</section>

      {/* Mortality & Meaning */}
<section className="pt-4 pb-12 md:pt-6">
  <div className="container mx-auto px-6 max-w-6xl">
    <div className="fade-in-element opacity-0 transition-opacity duration-1000 text-center mb-10">
      <h3 className="text-2xl md:text-3xl font-serif text-[#A98786] mb-3">
        Mortality & Meaning
      </h3>
      <div className="w-20 h-px bg-[#d4c5b9] mx-auto"></div>
    </div>

    <div className="grid md:grid-cols-[1.7fr_1.3fr] gap-8 md:gap-12 items-start">
      {/* Left: Text (wider) */}
      <div className="fade-in-element opacity-0 transition-opacity duration-1000 space-y-4 text-[15px] text-gray-600 leading-relaxed font-body">
        <p className="font-bold text-gray-600">
          Support for existential questions about life and death
        </p>
        
        <p>
          This is a space to speak openly about mortality, meaning, fear, and how you want to live – and perhaps die – with greater intention and presence.
        </p>
        
        <p>
          These sessions offer support for people contemplating aging and death, moving through grief or serious illness, or wanting to live more consciously in light of life&apos;s impermanence.
        </p>
        
        <p className="font-medium">
          Together, we make room to:
        </p>
        <ul className="space-y-2 list-none">
          <li className="flex items-start">
            <span className="text-[#A98786] mr-3 flex-shrink-0 leading-[1.5]">•</span>
            <span>Explore questions of meaning, values, and what truly matters</span>
          </li>
          <li className="flex items-start">
            <span className="text-[#A98786] mr-3 flex-shrink-0 leading-[1.5]">•</span>
            <span>Find steadiness amidst uncertainty, fear, or change</span>
          </li>
          <li className="flex items-start">
            <span className="text-[#A98786] mr-3 flex-shrink-0 leading-[1.5]">•</span>
            <span>Have the conversations that feel important with yourself and others</span>
          </li>
          <li className="flex items-start">
            <span className="text-[#A98786] mr-3 flex-shrink-0 leading-[1.5]">•</span>
            <span>Process grief, loss, or supporting someone through serious illness.</span>
          </li>
          <li className="flex items-start">
            <span className="text-[#A98786] mr-3 flex-shrink-0 leading-[1.5]">•</span>
            <span>Live with presence and clarity, even as circumstances change.</span>
          </li>
          <li className="flex items-start">
            <span className="text-[#A98786] mr-3 flex-shrink-0 leading-[1.5]">•</span>
            <span>Meet what is arising with less resistance and more acceptance.</span>
          </li>
        </ul>
        
        <p>
          This work draws on mindfulness and contemplative perspectives alongside psychological support,
          creating space for you to be present with whatever is – without needing to fix, fight, or flee from it.
        </p>
      </div>

      {/* Right: Image (narrower, tall) */}
      <div className="fade-in-element opacity-0 transition-opacity duration-1000 relative overflow-hidden h-[460px] md:h-[520px]">
        <img
          src="/mortality-image.png"
          alt="Mortality and Meaning"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#FAF9F6]/25 pointer-events-none"></div>
      </div>
    </div>

    <div className="fade-in-element opacity-0 transition-opacity duration-1000 mt-12 text-center">
      <CustomButton variant="therapy" size="sm" href="/contact">
        REQUEST A SESSION
      </CustomButton>
    </div>
  </div>
</section>


      {/* Divider Line */}
      <div className="container mx-auto max-w-6xl px-6">
        <div className="border-t border-gray-200"></div>
      </div>

      {/* Plant Medicine Preparation & Integration */}
      <section className="py-12 pb-20">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="fade-in-element opacity-0 transition-opacity duration-1000 text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-serif text-[#A98786] mb-3">
              Plant Medicine Preparation & Integration
            </h3>
            <div className="w-20 h-px bg-[#d4c5b9] mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
            {/* Right: Image */}
            <div className="fade-in-element opacity-0 transition-opacity duration-1000 relative overflow-hidden h-[400px]">
              <img
                src="/spiritual-integration.png"
                alt="Plant Medicine Support"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#FAF9F6]/25 pointer-events-none"></div>
            </div>
            
            {/* Right: Text */}
            <div className="fade-in-element opacity-0 transition-opacity duration-1000 space-y-4 text-[15px] text-gray-600 leading-relaxed font-body">
              <p className="font-bold text-gray-600">
                Psychological support for transformative experiences
              </p>
              
              <p>
                These sessions offer psychological support for individuals preparing for, or integrating, experiences with plant medicines in legal contexts.
              </p>
              
              <p>
                This work helps you approach these experiences with clarity and intention. It's not just about having a memorable experience; it's translating what arises into lasting change in your daily life.
              </p>
              
              <p>
                <strong>Preparation:</strong> We focus on helping you feel informed, emotionally prepared, and clear about your intentions, so you can approach the experience with clarity, safety and openness.
              </p>
              
              <p>
                <strong>Integration:</strong> This provides a safe, reflective space to make sense of what arose - the insights, emotions, or challenges - and explore how to bring them into your relationships, work, and everyday life in ways that support your wellbeing.
              </p>
              
              <p className="text-[14px] italic text-[#8C8779]">
                Please note: These sessions do not involve the provision of plant medicines, psychedelic-assisted therapy, or recommendations or referrals.
              </p>
            </div>
          </div>
          
          {/* CTA Button - Centered at bottom */}
          <div className="fade-in-element opacity-0 transition-opacity duration-1000 mt-12 text-center">
            <CustomButton variant="therapy" size="sm" href="/contact">
              REQUEST A SESSION
            </CustomButton>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        .fade-in-element {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 1s ease-out, transform 1s ease-out;
        }
        
        .fade-in-visible {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </div>
  );
};

export default Offerings;