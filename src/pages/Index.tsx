import React from "react";
import ReactDOM from "react-dom/client";
import { Helmet } from "react-helmet";
import CustomButton from "@/components/ui/custom-button";
import "./index.css"; // Tailwind / global styles

const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-rose-50 flex flex-col items-center justify-start px-4 pt-16 text-center">
      
      {/* SEO / Social Preview */}
      <Helmet>
        <title>Still Heart | Online Psychology Australia | Find Peace Within</title>
        <meta
          name="description"
          content="Find peace within. AHPRA registered psychologists offering online therapy integrating psychology with contemplative wisdom. Individual, couples, spiritual integration, and joint sessions."
        />
        <meta name="keywords" content="Still Heart, online psychologist Australia, AHPRA registered psychologist, spiritual psychology, mindfulness therapy, contemplative psychology, couples therapy online, individual therapy, telehealth psychology, therapy for spiritual seekers" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:title" content="Still Heart | Online Psychology Australia | Find Peace Within" />
        <meta
          property="og:description"
          content="Find peace within. AHPRA registered psychologists offering online therapy integrating psychology with contemplative wisdom."
        />
        <meta property="og:image" content="https://stillheart.space/OG-image.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Still Heart - Find peace within" />
        <meta property="og:url" content="https://stillheart.space" />
        <meta property="og:type" content="website" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Still Heart | Online Psychology Australia" />
        <meta
          name="twitter:description"
          content="Find peace within through online therapy integrating psychology with contemplative wisdom."
        />
        <meta name="twitter:image" content="https://stillheart.space/OG-image.png" />
        <meta name="twitter:image:alt" content="Still Heart - Online Psychology" />

        {/* Structured Data / JSON-LD */}
        <script type="application/ld+json">
          {`
          {
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            "name": "Still Heart",
            "url": "https://stillheart.space",
            "logo": "https://stillheart.space/stillheart-logo.png",
            "image": "https://stillheart.space/OG-image.png",
            "description": "AHPRA registered psychologists offering online therapy integrating psychology with contemplative wisdom. Serving clients across Australia and worldwide.",
            "address": {
              "@type": "PostalAddress",
              "addressCountry": "Australia"
            },
            "email": "info@stillheart.space",
            "areaServed": ["Australia", "India", "USA", "UK", "Canada", "Singapore"],
            "availableLanguage": ["English"],
            "hasCredential": "AHPRA Registered Psychologists",
            "knowsAbout": [
              "Psychology",
              "Mindfulness",
              "Contemplative Wisdom",
              "Advaita Vedanta",
              "Couples Therapy",
              "Individual Therapy",
              "Spiritual Integration",
              "Conscious Living"
            ],
            "offers": [
              {
                "@type": "Service",
                "name": "Individual Therapy",
                "description": "Online individual therapy for self-discovery and personal growth"
              },
              {
                "@type": "Service",
                "name": "Couples Therapy",
                "description": "Online couples therapy for building conscious relationships"
              },
              {
                "@type": "Service",
                "name": "Spiritual Integration Sessions",
                "description": "Integration of spiritual experiences with psychological insight"
              },
              {
                "@type": "Service",
                "name": "Joint Sessions",
                "description": "Sessions with both Cara and Gérard for comprehensive support"
              }
            ]
          }
          `}
        </script>
      </Helmet>

      {/* Hero Section */}
      <header className="max-w-3xl flex flex-col items-center">
        {/* Logo */}
        <img
          src="/stillheart-logo.png"
          alt="Still Heart - Online psychology | Find peace within"
          className="w-40 h-auto mb-4"
        />

        {/* Brand Name */}
        <h1 className="text-4xl sm:text-5xl font-serif text-[#595643] mb-4" style={{ letterSpacing: '0.02em' }}>
          Still Heart
        </h1>
        <p className="text-xl sm:text-2xl text-[#8C8779] italic mb-4">
          Find peace within
        </p>

        {/* Tagline / Poetic Intro */}
        <p className="text-lg sm:text-xl text-[#595643] mb-8 max-w-2xl">
          Online therapy integrating psychology with contemplative wisdom
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <CustomButton
            variant="therapy"
            size="lg"
            href="/contact"
          >
            Book a Session
          </CustomButton>
          <CustomButton
            variant="outline-therapy"
            size="lg"
            href="/about"
          >
            Learn More
          </CustomButton>
        </div>
      </header>

      {/* Approach Section */}
      <section className="mt-20 max-w-4xl text-left space-y-6">
        <h2 className="text-2xl font-serif text-[#595643]">Our Approach</h2>
        <p className="text-[#595643] leading-relaxed">
          Therapy that integrates psychology with contemplative wisdom, creating space for clarity, presence, and authentic living.
        </p>
        <ul className="list-disc list-inside text-[#595643] space-y-2">
          <li>Individual therapy for self-discovery and personal growth</li>
          <li>Couples therapy for conscious relationships</li>
          <li>Spiritual integration sessions combining psychological and contemplative approaches</li>
          <li>Joint sessions with both Cara and Gérard for comprehensive support</li>
          <li>Mindfulness and embodied practices</li>
          <li>Plant medicine preparation and integration support</li>
          <li>Online sessions via secure telehealth platform</li>
        </ul>
      </section>
    </div>
  );
};

// Render to root
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);