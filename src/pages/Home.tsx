import { Helmet } from "react-helmet";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useEffect, useRef } from "react";

const Home = () => {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    // Fade-in animation on scroll
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -100px 0px' }
    );

    const sections = document.querySelectorAll('.fade-in-section');
    sections.forEach((section) => observerRef.current?.observe(section));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white font-body">
      <style>{`
        .fade-in-section {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        }
        
        .fade-in-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

      <Helmet>
        <title>Still Heart | Online Therapy Australia</title>
        <meta name="description" content="Online psychological therapy for clarity, presence, and support through life's transitions." />
      </Helmet>

      <Navigation />

      {/* Hero Section */}
<section className="h-screen relative flex flex-col">
  {/* Background image */}
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{
      backgroundImage: "url('/hero-image.jpg')",
      backgroundPosition: "center",
    }}
  >
    {/* Overlay */}
    <div className="absolute inset-0 bg-white/45 md:bg-white/50 pointer-events-none" />
  </div>

  {/* Hero content */}
  <div className="relative z-10 flex flex-col flex-1 justify-between items-center px-6 pt-28 md:pt-32 lg:pt-36 pb-12 md:pb-16">
    {/* Centered text */}
    <div className="text-center">
      {/* Small header */}
      <p className="text-xs md:text-sm tracking-[0.2em] uppercase text-[#4A4738] mb-2">
        Still Heart &bull; Online Psychology
      </p>

      {/* Large hero text */}
      <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif text-[#4A4738] mb-4 leading-[1.2]">
        Find peace within
      </h1>
    </div>

    {/* CTA at bottom */}
    <a
      href="/contact"
      className="px-8 py-3 rounded-md bg-[#F5F1E8] text-[#3b3529] uppercase tracking-[0.18em] text-xs md:text-sm font-medium shadow-md shadow-black/10 hover:bg-white hover:shadow-lg hover:shadow-black/15 transition-all duration-300 inline-block"
    >
      REQUEST A SESSION
    </a>
  </div>
</section>

{/* Paragraph below banner */}
<section className="py-16 md:py-20 bg-[#4C4A3F] fade-in-section">
  <div className="max-w-4xl mx-auto px-6 md:px-12 text-left">
    <p className="text-lg md:text-xl text-[#F5F1E8] font-serif font-light leading-relaxed md:leading-loose tracking-wide">
  Online psychology for adults and couples seeking support with daily challenges or a deeper exploration of self.
  </p>

  <p className="text-lg md:text-xl text-[#F5F1E8] font-serif font-normal leading-relaxed md:leading-relaxed tracking-wide mt-4">
  Whether managing anxiety, depression, or relationship patterns, or reflecting on life, purpose, and spirituality - sessions create space for clarity, acceptance, and meaningful change.
</p>

  </div>
</section>

          {/* Image + Text Grid */}
          <section className="py-16 md:py-20 bg-white fade-in-section">
            <div className="container mx-auto px-6 md:px-12 lg:px-20 max-w-6xl">
              <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-stretch">

                {/* Image column */}
                <div className="relative flex items-center">
                  <div className="relative w-full h-[240px] md:h-[480px] overflow-hidden">
                    <img
                      src="/lake-stones.jpg"
                      alt="Peaceful lake with balanced stones"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-[#F5F1E8]/40" />
                  </div>
                </div>

                {/* Text column */}
                <div className="flex items-center">
                  <div className="space-y-4 text-[#595643] text-sm md:text-[15px] leading-relaxed md:leading-relaxed">
                    <p>
                      Here, therapy is a space where there is less pressure to manage, explain, or be different.
                    </p>

                    <p>
                      Many of us spend years seeking peace in things that constantly change – achievements, relationships, circumstances far beyond our control.{" "}
                      <span className="text-[#A98786] font-medium">
                        You are welcomed – fully, exactly as you are.
                      </span>
                    </p>

                    <p>
                      Together, we notice the patterns you carry, the roles you have outgrown, and the questions that are beginning to ask themselves. We explore what sits beneath – the inherited stories, the protective armour, the places where you have set yourself aside.
                    </p>

                    <p>
                      I bring a steady, psychologically grounded presence to support this process, while you remain the one who engages, notices, and chooses what unfolds.
                    </p>

                    <p>
                      This is not about fixing yourself. It is about gently seeing what is here and exploring what becomes possible when{" "}
                      <span className="text-[#A98786] font-medium">
                        acceptance
                      </span>{" "}
                      begins to replace effort.
                    </p>

                    <p>
                      Whether you come as an individual or a couple, seeking clarity in daily life, depth in relationship, or a place to reflect on what truly matters –{" "}
                      <span className="text-[#A98786] font-medium">
                        this space holds room for all of it.
                      </span>
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* Pull Quote */}
          <section className="pt-10 md:pt-14 pb-20 md:pb-24 bg-white fade-in-section">
            <div className="container mx-auto px-6 md:px-12 lg:px-20 max-w-3xl">

              <div className="h-px bg-[#A98786]/40 w-1/4 mx-auto mb-10"></div>

              <blockquote className="text-lg md:text-2xl text-center text-[#595643] leading-relaxed font-light italic">
                In the quiet seeing of what you are, the need to become anything falls away.
              </blockquote>

              <div className="h-px bg-[#A98786]/40 w-1/4 mx-auto mt-10"></div>

            </div>
          </section>


          {/* Offerings – compact cards + additional support */}
          <section className="py-20 md:py-24 bg-[#F8F7F4] fade-in-section">
            <div className="container mx-auto px-6 md:px-8 max-w-7xl">
              {/* Heading */}
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-amalfi text-center text-[#A98786] mb-10 md:mb-12">
                Offerings
              </h2>

              {/* Soft image band across top (optional, you can remove this if you prefer no image here) */}
              <div className="relative h-[220px] md:h-[260px] mb-14 md:mb-16 overflow-hidden">
                <img
                  src="/offerings-banner.png"
                  alt="Calm lake and mountains"
                  className="w-full h-full object-cover"
                  style={{ filter: 'sepia(0.2) brightness(1.05) saturate(0.9)' }}
                />

                {/* Cream overlay */}
                <div className="absolute inset-0 bg-[#F5F1E8]/55" />

                {/* Banner text, positioned lower */}
                <div className="absolute inset-0 flex items-end justify-center pb-8 md:pb-10">
                  <p className="text-center text-sm md:text-base text-[#595643] max-w-2xl px-6 leading-relaxed">
                    A space for steady, reflective support where psychology and contemplative practice meet,
                    tailored to the realities of your daily life.
                  </p>
                </div>
              </div>
            </div>  


              {/* Main offerings – 3 cards */}
<div className="grid md:grid-cols-3 gap-8 md:gap-10 mb-14 md:mb-16 fade-in-section">
  {/* Individual Support */}
  <div className="bg-white shadow-sm p-7 md:p-8 flex flex-col h-full">
    <h3 className="text-lg md:text-xl font-serif text-[#A98786] mb-6 text-center">
      Individual Support
    </h3>

    <div className="relative w-full h-40 md:h-44 mb-6">
      <img
        src="/individual-therapy-home.jpg"
        alt="Individual therapy and deeper practices"
        className="w-full h-full object-cover"
        style={{ filter: 'sepia(0.2) brightness(1.05) saturate(0.9)' }}
      />
      <div className="absolute inset-0 bg-[#F5F1E8]/30" />
    </div>

    <p className="text-[#595643] text-sm md:text-base leading-relaxed mb-6">
      One-to-one sessions to explore patterns, beliefs, and habits that shape your experience,
      supporting steadiness, authenticity, and a clearer sense of self.
    </p>

    <a
      href="/offerings#individual-support"

      className="mt-auto inline-flex items-center text-[#A98786] text-xs md:text-sm uppercase tracking-[0.12em] hover:text-[#8C8779] transition-colors duration-300"
    >
      Learn More <span className="ml-2">→</span>
    </a>
  </div>

  {/* Spiritual Integration */}
  <div className="bg-white shadow-sm p-7 md:p-8 flex flex-col h-full">
    <h3 className="text-lg md:text-xl font-serif text-[#A98786] mb-6 text-center">
      Spiritual Integration
    </h3>

    <div className="relative w-full h-40 md:h-44 mb-6">
      <img
        src="/white-lotus.jpg"
        alt="Spiritual integration and therapy"
        className="w-full h-full object-cover"
        style={{ filter: 'sepia(0.2) brightness(1.05) saturate(0.9)' }}
      />
      <div className="absolute inset-0 bg-[#F5F1E8]/30" />
    </div>

    <p className="text-[#595643] text-sm md:text-base leading-relaxed mb-6">
      Support for weaving your spiritual or contemplative practice into everyday life, so insight
      and devotion can sit alongside work, relationships, and responsibilities.
    </p>

    <a
      href="/offerings#spiritual-support"
      className="mt-auto inline-flex items-center text-[#A98786] text-xs md:text-sm uppercase tracking-[0.12em] hover:text-[#8C8779] transition-colors duration-300"
    >
      Learn More <span className="ml-2">→</span>
    </a>
  </div>

  {/* Relationship Support */}
  <div className="bg-white shadow-sm p-7 md:p-8 flex flex-col h-full">
    <h3 className="text-lg md:text-xl font-serif text-[#A98786] mb-6 text-center">
      Relationship Support
    </h3>

    <div className="relative w-full h-40 md:h-44 mb-6">
      <img
        src="/couples-therapy-home.jpg"
        alt="Relationship therapy and support"
        className="w-full h-full object-cover"
        style={{ filter: 'sepia(0.2) brightness(1.05) saturate(0.9)' }}
      />
      <div className="absolute inset-0 bg-[#F5F1E8]/30" />
    </div>

    <p className="text-[#595643] text-sm md:text-base leading-relaxed mb-6">
      For individuals and couples who wish to relate with more honesty, care, and understanding,
      and to gently work with repeating patterns in connection.
    </p>

    <a
      href="/offerings#relationship-support"
      className="mt-auto inline-flex items-center text-[#A98786] text-xs md:text-sm uppercase tracking-[0.12em] hover:text-[#8C8779] transition-colors duration-300"
    >
      Learn More <span className="ml-2">→</span>
    </a>
  </div>
</div>


              {/* Additional support + guided practice note */}
              <div className="fade-in-section">
                <div className="max-w-4xl mx-auto text-center mb-4">
                  <h4 className="text-sm md:text-base tracking-[0.18em] uppercase text-[#A98786] mb-3">
                    Additional areas of support
                  </h4>
                  <div className="max-w-3xl mx-auto text-sm md:text-base text-[#595643] leading-relaxed text-left">
  <p className="mb-4">
    Within the scope of general psychological support, there is also room for tender
    conversations around experiences that can be hard to hold alone.
  </p>

  <ul className="space-y-2 list-disc list-outside pl-8 marker:text-[#A98786]">
    <li>
      <span className="font-medium">
        Facing death, loss, and end-of-life transitions
      </span>
      , and the questions of meaning they bring.
    </li>
    <li>
      <span className="font-medium">
        Preparation and integration for plant medicine
      </span>
      {' '}in legal settings, with an emphasis on psychological safety and integration into daily life.
    </li>
  </ul>
</div>

                <div className="max-w-3xl mx-auto text-center mt-6">
                  <p className="text-[#595643] text-xs md:text-sm leading-relaxed italic">
                    Any session can be extended to include a 20‑minute guided practice in meditation, pranayama,
                    or gentle embodiment, where this feels supportive.
                  </p>
                </div>
                <div className="mt-6">
  <a
    href="/offerings#additional-support"
    className="inline-flex items-center text-[#A98786] text-xs md:text-sm uppercase tracking-[0.12em] hover:text-[#8C8779] transition-colors duration-300"
  >
    Learn More <span className="ml-2">→</span>
  </a>
</div>

              </div>
            </div>
          </section>


          {/* How It Works - Minimal */}
          <section className="py-20 md:py-24 bg-[#F8F7F4] fade-in-section">
            <div className="container mx-auto px-6 md:px-12 lg:px-20 max-w-6xl">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-amalfi text-center text-[#A98786] mb-12">
                How It&nbsp;&nbsp;&nbsp;Works
              </h2>

              <p className="text-center text-base md:text-lg text-[#595643] max-w-3xl mx-auto mb-14">
                Online sessions for clients in Australia and worldwide via secure video platform.
              </p>

              <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center mb-16">
                <div className="relative h-[400px] md:h-[500px]">
                  <img
                    src="/feet-sand.jpg"
                    alt="Taking the first step"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-[#F5F1E8]/50"></div>
                </div>

                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl md:text-2xl font-serif text-[#595643] mb-3">1. Book Your Session</h3>
                    <p className="text-base text-[#8C8779] leading-relaxed">
                      Access the bookings portal, select a service, and schedule your session.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl md:text-2xl font-serif text-[#595643] mb-3">2. Join the Wait Room</h3>
                    <p className="text-base text-[#8C8779] leading-relaxed">
                      Click the link in your confirmation email to join our secure virtual wait room.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl md:text-2xl font-serif text-[#595643] mb-3">3. Begin Your Work</h3>
                    <p className="text-base text-[#8C8779] leading-relaxed">
                      From the comfort of your own space, we explore what matters most to you.
                    </p>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <a href="/contact" className="inline-block px-8 py-3 bg-[#A98786] text-white uppercase tracking-wider text-sm hover:bg-[#8C8779] transition-all duration-300">
                                    Request a Session
                </a>
              </div>
            </div>
          </section>

          <Footer />
        </div>
      );
};

export default Home;