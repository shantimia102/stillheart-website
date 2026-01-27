import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const quotes = [
  {
    text: "Peace is not something to be attained; it is what remains when what disturbs it is seen.",
    author: "Rupert Spira"
  },
  {
    text: "Nothing has to be done. Just see what is.",
    author: "Sri Nisargadatta Maharaj"
  },
  {
    text: "The quieter you become, the more you can hear.",
    author: "Ram Dass"
  },
  {
    text: "Peace and joy are in your own self; they cannot be found elsewhere.",
    author: "Sri Anandamayi Ma"
  },
  {
    text: "Freedom is not an achievement; it is a recognition.",
    author: "Jean Klein"
  }
];

const QuoteCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  const nextQuote = () => {
    setIsVisible(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % quotes.length);
      setIsVisible(true);
    }, 500);
  };

  const prevQuote = () => {
    setIsVisible(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + quotes.length) % quotes.length);
      setIsVisible(true);
    }, 500);
  };

  useEffect(() => {
    const interval = setInterval(nextQuote, 12000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative flex items-center justify-center gap-12 max-w-5xl mx-auto pt-12 pb-8">
      <button
        onClick={prevQuote}
        className="p-3 rounded-full hover:bg-gray-100 transition-colors flex-shrink-0 opacity-60 hover:opacity-100"
        aria-label="Previous quote"
      >
        <ChevronLeft className="w-6 h-6 text-[#8b7355]" />
      </button>
      
      <div className="flex-1 min-h-[280px] flex flex-col justify-center">
        <div className="border-t border-gray-300 mb-16"></div>
        <blockquote 
          className={`text-center px-6 transition-opacity duration-500 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <p className="text-2xl md:text-3xl lg:text-4xl text-[#595643] leading-relaxed mb-10 font-serif italic">
            "{quotes[currentIndex].text}"
          </p>
          <footer className="text-base md:text-lg text-[#8b7355] font-body">
            — {quotes[currentIndex].author}
          </footer>
        </blockquote>
        <div className="border-b border-gray-300 mt-16"></div>
      </div>
      
      <button
        onClick={nextQuote}
        className="p-3 rounded-full hover:bg-gray-100 transition-colors flex-shrink-0 opacity-60 hover:opacity-100"
        aria-label="Next quote"
      >
        <ChevronRight className="w-6 h-6 text-[#8b7355]" />
      </button>
    </div>
  );
};

const Approach = () => {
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

    document.querySelectorAll('.fade-in-section').forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F6] font-body">
      <Helmet>
        <title>Approach | Still Heart Psychotherapy</title>
        <meta name="description" content="The philosophical and contemplative foundations that inform Still Heart Psychotherapy's approach to therapeutic work." />
      </Helmet>

      <Navigation />

      {/* Hero Section - Full Screen with meditation image */}
      <section className="relative h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/approach-hero.png" 
            alt="Woman in meditation, embodying stillness and peace"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#FAF9F6]/20"></div>
        </div>
      </section>

      {/* The Still Heart - Title with underline */}
      <section className="py-24">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-serif text-[#595643] tracking-wide mb-4">
            The Still Heart
          </h1>
          <div className="w-24 h-px bg-[#d4c5b9] mx-auto"></div>
        </div>
      </section>

      {/* Opening Lines - slower fade, more space */}
      <section className="fade-in-section opacity-0 transition-opacity duration-2000 py-16">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <p className="text-2xl md:text-3xl font-serif text-[#595643] leading-relaxed mb-20">
            Peace is not something to be found.
          </p>
          <p className="text-2xl md:text-3xl font-serif text-[#595643] leading-relaxed">
            It's what remains when we stop searching.
          </p>
        </div>
      </section>
      
      {/* Extra space before next section */}
      <div className="h-20"></div>

      {/* Divider Line */}
      <div className="container mx-auto max-w-6xl px-6">
        <div className="border-t border-gray-200"></div>
      </div>

      {/* The Ground - No image, just text */}
      <section className="fade-in-section opacity-0 transition-opacity duration-1000 py-20">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-[#595643] mb-3">
              The Ground
            </h2>
            <div className="w-24 h-px bg-[#d4c5b9] mx-auto"></div>
          </div>
          
          <div className="space-y-6 text-base md:text-lg text-[#595643] leading-relaxed font-body text-center">
            <p>
              Alongside my training as a psychologist, I have spent many years engaged in <span className="text-[#A98786]">meditation, 
              yoga</span>, and the study of <span className="text-[#A98786]">Advaita Vedanta</span>. These traditions quietly inform how I 
              understand the human experience, suffering, and the possibility of change.
            </p>
            
            <p>
              They shape how I listen, how I sit with people, and the kind of space I aim to create.
            </p>
            
            <p>
              Beneath our conditioning, protective strategies, and the stories we carry about ourselves, 
              there is a capacity for <strong>awareness and presence</strong> that remains intact, even when we are struggling. This understanding 
              guides the container in which the work unfolds.
            </p>
          </div>
        </div>
      </section>

      {/* Divider Line */}
      <div className="container mx-auto max-w-6xl px-6">
        <div className="border-t border-gray-200"></div>
      </div>

      {/* The Practice - with hands image on left, all text on right */}
      <section className="fade-in-section opacity-0 transition-opacity duration-1000 py-20">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-[#595643] mb-3">
              The Practice
            </h2>
            <div className="w-24 h-px bg-[#d4c5b9] mx-auto"></div>
          </div>
          
          {/* Side by side: Image left, ALL text right */}
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
            {/* Left: Image with cream overlay - cropped height */}
            <div className="relative overflow-hidden h-[500px]">
              <img 
                src="/approach-hands.png" 
                alt="Hands resting in meditation, soft morning light"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#FAF9F6]/15 pointer-events-none"></div>
            </div>
            
            {/* Right: Refined text */}
            <div className="space-y-6 text-base md:text-lg text-[#595643] leading-relaxed font-body text-center md:text-left">
              <p>
                <strong>Here, you are welcomed - fully, exactly as you are.</strong>
              </p>
                            
              <p>
                Many of us learned early in life to adapt in order to belong. <span className="text-[#A98786]">Anxiety, perfectionism, 
                self-criticism, discontent or disconnection</span> can be signs these old strategies are still operating.
              </p>
              
              <p>
                Therapy becomes a place to gently notice these patterns, allow space for what has 
                been protected against, and reconnect with parts of yourself that may have been set aside.
              </p>
              
              <p>
                When people feel safe enough to take off the masks and step out of the usual roles, it can feel vulnerable at first. Practising this with a trusted therapist allows things to gradually settle, so this way of being can begin to flow into everyday life and relationships.
              </p>
              
              <p>
                This work is not about fixing yourself. It is about learning to relate to yourself and the world
                with greater acceptance, so the pressure to be different can begin to soften.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Divider Line */}
      <div className="container mx-auto max-w-6xl px-6">
        <div className="border-t border-gray-200"></div>
      </div>

      {/* The Return - with closing image on right, all text on left */}
      <section className="fade-in-section opacity-0 transition-opacity duration-1000 py-20">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-[#595643] mb-3">
              The Return
            </h2>
            <div className="w-24 h-px bg-[#d4c5b9] mx-auto"></div>
          </div>
          
          {/* Side by side: ALL text left, image right */}
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
            {/* Left: ALL text */}
            <div className="space-y-6 text-base md:text-lg text-[#595643] leading-relaxed font-body text-center md:text-left order-2 md:order-1">
              <p>
                Growth is not about becoming someone new.
              </p>
              
              <p>
                It is a <span className="text-[#A98786]">return to presence</span>, a different way of relating to what arises, rather than 
                trying to control or avoid it.
              </p>
              
              <p>
                As clarity grows, people often find they can meet difficulty with greater steadiness. 
                They become more able to <span className="text-[#A98786]">respond rather than react</span>. Relationships feel more authentic. 
                Decisions are guided less by fear and more by what feels <span className="text-[#A98786]">aligned</span>.
              </p>
              
              <p>
                Working from the still heart means <span className="text-[#A98786]">resting with what is already here</span>.
              </p>
              
              <p>
                Allowing clarity to emerge naturally.
              </p>
              
              <p>
                Letting life be met with greater honesty and compassion.
              </p>
              
              <p>
                Not striving for peace, but recognising what remains when striving falls away.
              </p>
            </div>
            
            {/* Right: Image with cream overlay - cropped height */}
            <div className="relative overflow-hidden order-1 md:order-2 h-[500px]">
              <img 
                src="/approach-closing.png" 
                alt="Peaceful natural scene, contemplative space"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#FAF9F6]/15 pointer-events-none"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Carousel - no divider line before it, refined spacing */}
<section className="fade-in-section opacity-0 transition-opacity duration-1000 pt-2 pb-10">
  <div className="container mx-auto px-6">
    <QuoteCarousel />
  </div>
</section>

{/* Closing CTA moved immediately below carousel */}
<section className="fade-in-section py-10">
  <div className="container mx-auto px-6 max-w-3xl text-center">
    <p className="text-lg md:text-xl text-[#595643] font-serif leading-relaxed mb-6">
      If this approach resonates, I invite you to take the next step.
    </p>

    <a
      href="/contact"
      className="inline-flex items-center px-8 py-3 rounded-md bg-[#F5F1E8] text-[#3b3529] uppercase tracking-[0.18em] text-xs md:text-sm font-medium shadow-md shadow-black/10 hover:bg-white hover:shadow-lg hover:shadow-black/15 transition-all duration-300"
    >
      Request a Session
    </a>
  </div>
</section>

      <Footer />

      <style>{`
        .fade-in-section {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 1s ease-out, transform 1s ease-out;
        }
        
        .duration-2000 {
          transition: opacity 2s ease-out, transform 2s ease-out !important;
        }
        
        .fade-in-visible {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </div>
  );
};

export default Approach;