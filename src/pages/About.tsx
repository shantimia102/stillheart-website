import React, { useState, useEffect } from 'react';
import { Helmet } from "react-helmet";
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import MeetMeAccordion from "@/components/MeetMeAccordion";

const aboutQuotes = [
  {
    text: "Your own Self-realization is the greatest service you can render the world.",
    author: "Sri Ramana Maharshi"
  },
  {
    text: "Happiness is your nature. It arises from peace within.",
    author: "Sri Ramana Maharshi"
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
  }
];

const QuoteCarousel = ({ quotes }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextQuote = () => {
    setCurrentIndex((prev) => (prev + 1) % quotes.length);
  };

  const prevQuote = () => {
    setCurrentIndex((prev) => (prev - 1 + quotes.length) % quotes.length);
  };

  useEffect(() => {
    const interval = setInterval(nextQuote, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative flex items-center gap-2 md:gap-4">
      <button
        onClick={prevQuote}
        className="p-2 rounded-full hover:bg-gray-200 transition-colors flex-shrink-0"
        aria-label="Previous quote"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-[#595643]" />
      </button>
      
      <div className="flex-1 min-h-[250px] md:min-h-[300px] flex flex-col justify-center">
        <div className="border-t border-gray-300 mb-6 md:mb-8"></div>
        <blockquote className="text-center px-2 md:px-4">
          <p className="text-lg md:text-xl lg:text-2xl text-[#595643] leading-relaxed mb-6 md:mb-8 font-serif italic" style={{ lineHeight: '2' }}>
            "{quotes[currentIndex].text}"
          </p>
          <footer className="text-sm md:text-base text-[#595643] mb-6 md:mb-8">
            — {quotes[currentIndex].author}
          </footer>
        </blockquote>
        <div className="border-b border-gray-300 mb-6 md:mb-8"></div>
      </div>
      
      <button
        onClick={nextQuote}
        className="p-2 rounded-full hover:bg-gray-200 transition-colors flex-shrink-0"
        aria-label="Next quote"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-[#595643]" />
      </button>
    </div>
  );
};

const About = () => {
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
        <meta property="og:url" content="https://cara-mueller-psychologist.netlify.app/about" />
        <meta property="og:image" content="https://cara-mueller-psychologist.netlify.app/OG-image.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Cara Mueller - Online Psychologist - Find peace within" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About Cara Mueller | AHPRA Registered Psychologist" />
        <meta name="twitter:description" content="AHPRA registered psychologist offering online therapy across Australia and worldwide." />
        <meta name="twitter:image" content="https://cara-mueller-psychologist.netlify.app/OG-image.png" />
        <meta name="twitter:image:alt" content="Cara Mueller Psychologist logo" />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Cara Mueller",
            "jobTitle": "Psychologist",
            "url": "https://cara-mueller-psychologist.netlify.app/about",
            "image": "https://cara-mueller-psychologist.netlify.app/Cara-bio.png",
            "worksFor": {
              "@type": "Organization",
              "name": "Cara Mueller Psychologist"
            },
            "knowsAbout": [
              "Psychology",
              "Mindfulness",
              "Advaita Vedanta",
              "Couples Therapy",
              "Psychedelic Integration",
              "Conscious Living"
            ],
            "hasCredential": "AHPRA Registered Psychologist"
          })}
        </script>
      </Helmet>
      
      <Navigation />
      
      {/* Hero Banner - Mobile: shorter, Desktop: original */}
      <section 
  className="h-[60vh] md:h-screen flex items-center justify-center bg-cover bg-center relative"
  style={{ backgroundImage: `url(/donkeys.jpg)` }}
>
  <div className="absolute inset-0 bg-[#F5F1E8]/85 md:bg-[#F5F1E8]/85"></div>
  <div className="relative z-10 text-center px-6 md:px-8">
    <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif text-[#595643] leading-tight">
      Pleased to meet you
    </h1>
    <p className="mt-3 text-sm md:text-base text-[#595643] font-light">
      A little about who I am and how I work.
    </p>
  </div>
</section>


{/* Pull Quote - First */}
<section className="py-12 md:py-16 bg-[#F3F0ED]">
  <div className="container mx-auto px-6 md:px-12 lg:px-20 max-w-3xl">
    <p className="text-2xl md:text-3xl lg:text-4xl text-center text-[#595643] leading-relaxed md:leading-loose lg:leading-loose font-serif italic">
      Within the quiet of your own heart, you can find rest, clarity, and a gentle strength to meet whatever comes.
    </p>
  </div>
</section>

      {/* Bio Section */}
<section className="py-16 bg-[#FAF9F6]">
  <div className="max-w-5xl mx-auto px-6 md:px-8 lg:px-0">

    {/* Name + Title centered at the top */}
    <div className="text-center mb-10">
      <h2 className="text-3xl md:text-4xl font-serif text-[#595643]">
        Cara Mueller
      </h2>
      <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-[#8C8779]">
        PSYCHOLOGIST
      </p>
    </div>

    {/* BLOCK A: intro full-width */}
    <div className="text-[#595643] leading-relaxed text-sm md:text-base space-y-4 md:space-y-5 mb-8 md:mb-10">
      <p>
        Cara is an Australian (AHPRA) registered psychologist with experience
        offering sessions for individuals, couples and families.
      </p>
    </div>

    {/* BLOCK B: image + bullets in columns */}
    <div className="grid grid-cols-1 md:grid-cols-[350px_1fr] lg:grid-cols-[400px_1fr] gap-8 md:gap-12 items-start">
      {/* Photo */}
      <div className="flex justify-center md:justify-start">
        <div className="w-64 h-80 md:w-80 md:h-96 lg:w-96 lg:h-[420px] overflow-hidden mx-auto">
          <img
            src="/Cara-bio.png"
            alt="Cara Mueller, AHPRA registered psychologist specializing in mindfulness and spiritual psychology"
            className="w-full h-full object-cover"
            style={{
              filter: "sepia(0.15) brightness(1.05) saturate(0.9)",
            }}
          />
        </div>
      </div>

      {/* Text beside and under the image */}
      <div className="space-y-4 md:space-y-5 text-[#595643] leading-relaxed text-sm md:text-base">
        <p>
        In sessions, you are invited to pause, notice what is here, and
        explore both your inner experience and the awareness that observes it.
        Cara helps you find a steady perspective from which to see through
        patterns of thought and conditioning, recognising they are not who you
        are, so you can live with greater calm, clarity, and authenticity.
      </p>

        <p className="font-semibold">
          People often use this space to:
        </p>

        <ul className="space-y-2 ml-4 md:ml-6 text-[#595643] list-none mb-5 md:mb-6">
          <li>
            <span className="text-[#A98786] mr-2">•</span>
            Explore ways to find steadiness and perspective amidst
            uncertainty
          </li>
          <li>
            <span className="text-[#A98786] mr-2">•</span>
            Explore ways to express themselves more authentically and
            confidently
          </li>
          <li>
            <span className="text-[#A98786] mr-2">•</span>
            Reflect on their values and what matters most
          </li>
          <li>
            <span className="text-[#A98786] mr-2">•</span>
            Build deeper, more meaningful relationships
          </li>
          <li>
            <span className="text-[#A98786] mr-2">•</span>
            Relate to all parts of themselves with curiosity, acceptance, and
            compassion
          </li>
        </ul>
        <p>
        Cara&apos;s approach is warm, steady, and attentive – offering both
        presence and thoughtful guidance while meeting each person where they
        are. Her work is informed by her ongoing studies in psychology, Advaita
        Vedanta, yoga, and experience with contemplative practices.
        </p>
      </div>
    </div>

    {/* BLOCK C: remaining closing text full-width */}
    <div className="mt-8 space-y-4 md:space-y-5 text-[#595643] leading-relaxed text-sm md:text-base">
      <p>
        Working online allows Cara the freedom to live in alignment with her own
        values - an approach she seeks to embody in her work. She is often
        overseas which means her services are not eligible for Australian
        Medicare rebates. Fees are kept accessible for deeper, ongoing work.
      </p>
    </div>
  </div>
</section>
  


<MeetMeAccordion />



      <Footer />
    </div>
  );
};

export default About;