import { useEffect, useState, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import React from 'react';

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
    text: "Your own Self-realization is the greatest service you can render the world.",
    author: "Sri Ramana Maharshi"
  },
  {
    text: "Happiness is your nature. It arises from peace within.",
    author: "Sri Ramana Maharshi"
  },
  {
    text: "Compassion is not a relationship between the healer and the wounded. It's a relationship between equals.",
    author: "Pema Chödrön"
  },
  {
    text: "It is always the false that makes you suffer - false desires, fears, values, and ideas. Abandon the false and you are free.",
    author: "Sri Nisargadatta Maharaj"
  },
  {
  text: "You are already that which you seek.",
  author: "Sri Nisargadatta Maharaj"
  },
  {
  "text": "Peace comes from within. Do not seek it without.",
  "author": "Buddha"
  },
  {
  "text": "Be where you are; otherwise you will miss your life.",
  "author": "Buddha"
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
    <div className="relative flex items-center justify-center gap-8 md:gap-12 max-w-5xl mx-auto pt-12 pb-8">
      <button
        onClick={prevQuote}
        className="p-3 rounded-full hover:bg-gray-100 transition-colors flex-shrink-0 opacity-60 hover:opacity-100"
        aria-label="Previous quote"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-[#A98786]" />
      </button>
      
      <div className="flex-1 min-h-[240px] md:min-h-[260px] flex flex-col justify-center">
        <blockquote 
          className={`text-center px-4 md:px-6 transition-opacity duration-500 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <p className="text-xl md:text-2xl lg:text-3xl text-[#595643] leading-relaxed mb-8 md:mb-10 font-serif italic">
            "{quotes[currentIndex].text}"
          </p>
          <footer className="text-sm md:text-base text-[#595643]/70">
            - {quotes[currentIndex].author}
          </footer>
        </blockquote>
      </div>
      
      <button
        onClick={nextQuote}
        className="p-3 rounded-full hover:bg-gray-100 transition-colors flex-shrink-0 opacity-60 hover:opacity-100"
        aria-label="Next quote"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-[#A98786]" />
      </button>
    </div>
  );
};

const Approach = () => {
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

    document.querySelectorAll('.fade-in-section').forEach((el) => {
      if (observerRef.current) observerRef.current.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F6] font-body">
      <Helmet>
        <title>Approach | Still Heart Psychology</title>
        <meta name="description" content="The philosophical and contemplative foundations that inform Still Heart Psychology's approach to therapeutic work." />
      </Helmet>

      <Navigation />

      {/* Hero Section - Still, no animation */}
      <section className="h-screen relative flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/approach-hero.webp" 
            alt="Woman in meditation, embodying stillness and peace"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#FAF9F6]/50"></div>
        </div>
      </section>

      {/* The Still Heart - Title */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-amalfi text-[#A98786] mb-4">
            The Still Heart
          </h1>
          <div className="w-24 h-px bg-[#A98786]/30 mx-auto"></div>
        </div>
      </section>

      {/* Opening Lines - Gentle fade */}
      <section className="fade-in-section py-16 md:py-20">
        <div className="container mx-auto px-6 max-w-3xl text-center space-y-16 md:space-y-20">
          <p className="text-2xl md:text-3xl font-serif text-[#595643] leading-relaxed">
            Peace is not something to be found.
          </p>
          <p className="text-2xl md:text-3xl font-serif text-[#595643] leading-relaxed">
            It's what remains when we stop searching.
          </p>
        </div>
      </section>
      
      {/* Breathing space */}
      <div className="h-16 md:h-20"></div>

      {/* Elegant divider */}
      <div className="container mx-auto max-w-6xl px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-[#A98786]/20 to-transparent"></div>
      </div>

      {/* The Ground - Text left, image right */}
      <section className="fade-in-section py-20 md:py-24">
        <div className="container mx-auto px-6 max-w-6xl">
          
          {/* Heading */}
          <div className="text-center mb-16 md:mb-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-amalfi text-[#A98786] mb-4">
              The Ground
            </h2>
            <div className="w-24 h-px bg-[#A98786]/30 mx-auto"></div>
          </div>

          {/* Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
            
            {/* Text */}
            <div className="space-y-6 text-[15px] md:text-base text-[#595643] leading-relaxed order-2 md:order-1">
              <p>
                Alongside my training as a psychologist, I have spent many years engaged in{" "}
                <span className="text-[#A98786] font-medium">meditation and yoga</span> practice, and the study of{" "}
                <span className="text-[#A98786] font-medium">Advaita Vedānta</span>. These traditions quietly inform how I 
                understand the human experience, suffering, and the possibility of change.
              </p>

              <p>
                They shape how I listen, how I sit with people, and the kind of space I aim to create.
              </p>

              <p>
                What I offer, beneath technique and theory, is a steady presence. As we sit together, 
                your system can begin to attune to that stillness and remember its own.
              </p>

              <p>
                Beneath our conditioning, protective strategies, and the stories we carry about ourselves, 
                there is a capacity for <span className="font-medium text-[#A98786]">awareness and presence</span> that remains untouched, even 
                in the midst of struggle. This understanding guides the container in which the work unfolds.
              </p>
            </div>

            {/* Image - still */}
            <div className="relative overflow-hidden order-1 md:order-2 h-[400px] md:h-[500px]">
              <img 
                src="/approach-ground.webp"
                alt="A quiet, grounding image"
                className="w-full h-full object-cover"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="container mx-auto max-w-6xl px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-[#A98786]/20 to-transparent"></div>
      </div>

      {/* The Practice - Image left, text right */}
      <section className="fade-in-section py-20 md:py-24">
        <div className="container mx-auto px-6 max-w-6xl">
          
          <div className="text-center mb-16 md:mb-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-amalfi text-[#A98786] mb-4">
              The Practice
            </h2>
            <div className="w-24 h-px bg-[#A98786]/30 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
            
            {/* Image - still */}
            <div className="relative overflow-hidden h-[400px] md:h-[500px]">
              <img 
                src="/approach-hands.webp" 
                alt="Hands resting in meditation, soft morning light"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Text */}
            <div className="space-y-6 text-[15px] md:text-base text-[#595643] leading-relaxed">
              <p className="font-medium text-[#A98786]">
                Here, you are welcomed - fully, exactly as you are.
              </p>
                            
              <p>
                Many of us learned early in life to adapt in order to belong. <span className="text-[#A98786] font-medium">Anxiety, perfectionism, 
                self-criticism, discontent or disconnection</span> can be signs these old strategies are still operating.
              </p>
              
              <p>
                In therapy, we gently notice these patterns together, make space for what has been pushed away, and reconnect with parts of you that may have been set aside.
              </p>
              
              <p>
                When people feel safe enough to take off the masks and step out of the usual roles, it can feel vulnerable at first. Practising this with a trusted therapist allows things to gradually settle, so this way of being can begin to flow into everyday life and relationships.
              </p>
              
              <p>
                This work is not about fixing yourself. It is about learning to relate to yourself and the world with more honesty, kindness and compassion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="container mx-auto max-w-6xl px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-[#A98786]/20 to-transparent"></div>
      </div>

      {/* The Return - Text left, image right */}
      <section className="fade-in-section py-20 md:py-24">
        <div className="container mx-auto px-6 max-w-6xl">
          
          <div className="text-center mb-16 md:mb-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-amalfi text-[#A98786] mb-4">
              The Return
            </h2>
            <div className="w-24 h-px bg-[#A98786]/30 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
            
            {/* Text */}
            <div className="space-y-6 text-[15px] md:text-base text-[#595643] leading-relaxed order-2 md:order-1">
              <p>
                Growth is not about becoming someone new.
              </p>
              
              <p>
                It is a <span className="text-[#A98786] font-medium">return to presence</span>: a different way of relating to whatever arises, rather than 
                trying to control or avoid it.
              </p>
              
              <p>
                As clarity grows, people often find they can meet difficulty with greater steadiness. 
                They feel more able to <span className="text-[#A98786] font-medium">pause and respond rather than react</span>. Relationships feel more genuine. 
                Decisions are guided less by fear and more by what feels <span className="text-[#A98786] font-medium">aligned and truthful</span> for them.
              </p>
              
              <p>
                Working from the still heart means <span className="text-[#A98786] font-medium">resting with what is already here</span>, rather than fighting yourself or your experience.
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
            
            {/* Image - still */}
            <div className="relative overflow-hidden order-1 md:order-2 h-[400px] md:h-[500px]">
              <img 
                src="/approach-closing.webp" 
                alt="Peaceful natural scene, contemplative space"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quote Carousel - with paper background parallax */}
      <section className="fade-in-section pt-16 md:pt-20 pb-12 md:pb-16 bg-white relative overflow-hidden">
        {/* Paper texture background - stays still as page scrolls */}
        <div 
          className="absolute inset-0 opacity-40 bg-cover bg-center"
          style={{
            backgroundImage: `url('/paper.webp')`,
            backgroundAttachment: 'fixed'
          }}
        />
        
        <div className="container mx-auto px-6 relative z-10">
          <QuoteCarousel />
        </div>
      </section>

      {/* Closing CTA */}
      <section className="fade-in-section py-16 md:py-20">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <p className="text-lg md:text-xl text-[#595643] font-serif leading-relaxed mb-8">
            If this approach resonates, I invite you to take the next step.
          </p>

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
        .fade-in-section {
          opacity: 0;
          transition: opacity 1.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .fade-in-visible {
          opacity: 1 !important;
        }
      `}</style>
    </div>
  );
};

export default Approach;