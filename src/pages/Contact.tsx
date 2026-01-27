import { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    if (!window.Koalendar) {
      window.Koalendar = window.Koalendar || function () {
        (window.Koalendar.props = window.Koalendar.props || []).push(arguments);
      };
    }

    const script = document.createElement("script");
    script.src = "https://koalendar.com/assets/widget.js";
    script.async = true;

    script.onload = () => {
      if (window.Koalendar) {
        window.Koalendar("inline", {
          url: "https://koalendar.com/e/session-with-cara",
          selector: "#inline-widget-session-with-cara",
        });
      }

      setTimeout(() => {
        const style = document.createElement("style");
        style.textContent = `
          #inline-widget-session-with-cara a[href*="koalendar.com"][href*="page"],
          #inline-widget-session-with-cara a[href*="koalendar.com"]:not([href*="session-with-cara"]) {
            color: #9ca3af !important;
            opacity: 0.5 !important;
            transition: opacity 0.3s ease !important;
          }
          #inline-widget-session-with-cara a[href*="koalendar.com"][href*="page"] *,
          #inline-widget-session-with-cara a[href*="koalendar.com"]:not([href*="session-with-cara"]) * {
            color: #9ca3af !important;
          }
          #inline-widget-session-with-cara a[href*="koalendar.com"][href*="page"] svg,
          #inline-widget-session-with-cara a[href*="koalendar.com"][href*="page"] svg *,
          #inline-widget-session-with-cara a[href*="koalendar.com"]:not([href*="session-with-cara"]) svg,
          #inline-widget-session-with-cara a[href*="koalendar.com"]:not([href*="session-with-cara"]) svg * {
            fill: #9ca3af !important;
            stroke: #9ca3af !important;
          }
          #inline-widget-session-with-cara > div > div:last-child,
          #inline-widget-session-with-cara [class*="branding"],
          #inline-widget-session-with-cara [class*="powered"] {
            opacity: 0.4 !important;
          }
          #inline-widget-session-with-cara a[href*="koalendar.com"]:not([href*="session-with-cara"]):hover {
            opacity: 0.7 !important;
          }
        `;
        document.head.appendChild(style);
      }, 2000);
    };

    document.body.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
      const styles = document.querySelectorAll("style");
      styles.forEach((style) => {
        if (
          style.textContent &&
          style.textContent.includes("inline-widget-session-with-cara")
        ) {
          style.remove();
        }
      });
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const mailtoLink = `mailto:info@stillheart.space?subject=Contact from ${formData.firstName} ${formData.lastName}&body=${encodeURIComponent(
      `Name: ${formData.firstName} ${formData.lastName}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    window.location.href = mailtoLink;

    toast({
      title: "Opening email client...",
      description:
        "Your message will be sent via your default email application.",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] font-body">
      <Helmet>
        <title>
          Contact Still Heart | Book Online Therapy Session | AHPRA Psychologist
          Australia
        </title>
        <meta
          name="description"
          content="Get in touch with Still Heart. Book online therapy sessions for individual therapy, couples therapy, spiritual integration, and joint sessions."
        />
        <meta
          name="keywords"
          content="contact psychologist Australia, book online therapy, schedule therapy session, AHPRA psychologist contact, online therapy booking, telehealth psychology Australia, therapy appointment, Still Heart contact"
        />
        <meta
          property="og:title"
          content="Contact Still Heart | Book Online Therapy Session"
        />
        <meta
          property="og:description"
          content="Get in touch to book your online therapy session. Individual, couples, spiritual integration, and joint sessions available via secure telehealth."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://stillheart.space/contact"
        />
        <meta
          property="og:image"
          content="https://stillheart.space/OG-image.png"
        />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta
          property="og:image:alt"
          content="Still Heart - Find peace within"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Contact Still Heart | Book Therapy Session"
        />
        <meta
          name="twitter:description"
          content="Get in touch to book your online therapy session with AHPRA registered psychologists."
        />
        <meta
          name="twitter:image"
          content="https://stillheart.space/OG-image.png"
        />
        <meta name="twitter:image:alt" content="Still Heart logo" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Contact Still Heart",
            description:
              "Contact page for booking online therapy sessions with Still Heart",
            url: "https://stillheart.space/contact",
            mainEntity: {
              "@type": "ProfessionalService",
              name: "Still Heart",
              email: "info@stillheart.space",
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "Customer Service",
                email: "info@stillheart.space",
                availableLanguage: "English",
              },
            },
          })}
        </script>
      </Helmet>

      <Navigation />

      {/* Hero Banner – full screen, simple text */}
<section
  className="relative h-screen w-full overflow-hidden flex items-end justify-center"
  style={{
    backgroundImage: "url('/elephants.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="absolute inset-0 bg-[#F5F1E8]/70 md:bg-[#F5F1E8]/65" />

  <div className="relative z-10 text-center px-6 md:px-8 -translate-y-10 md:-translate-y-16">
    <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#595643] leading-tight">
      Get in touch
    </h1>
  </div>
</section>

      {/* Intro strip */}
      <section className="py-8 md:py-10 bg-[#A98786]/10">
        <div className="container mx-auto px-6 md:px-8 text-center">
          <p className="text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            <span className="font-serif text-[#A98786] text-xl md:text-2xl block mb-2">
              Ready to begin?
            </span>
            <span className="text-[#595643] font-light">
              Book a session directly below, or use the form if you would prefer
              to reach out with a question first.
            </span>
          </p>
        </div>
      </section>

      {/* Booking calendar */}
      <section className="pt-8 pb-12 md:pt-10 md:pb-16 bg-gradient-to-b from-[#A98786]/15 via-white to-white">
        <div className="container mx-auto px-6 md:px-8 max-w-5xl">
          <div className="text-center mb-6 md:mb-8">
            <h2 className="text-3xl md:text-4xl font-serif text-[#595643] mb-2 md:mb-3">
              Book your session
            </h2>
            <p className="text-[#595643] text-base md:text-lg font-light">
              Choose a time that works for you. You will receive confirmation and
              details for your online session.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-4 md:p-6 border border-[#A98786]/20">
            <div id="inline-widget-session-with-cara"></div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="py-4 md:py-5 bg-gradient-to-b from-white to-[#FAF9F6]">
        <div className="flex items-center justify-center">
          <div className="h-px w-24 md:w-32 bg-gradient-to-r from-transparent via-[#A98786]/50 to-[#A98786]/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#A98786]/50 mx-4 md:mx-6" />
          <div className="h-px w-24 md:w-32 bg-gradient-to-l from-transparent via-[#A98786]/50 to-[#A98786]/50" />
        </div>
      </div>

      {/* Contact form */}
      <section className="pt-8 pb-14 md:pt-10 md:pb-18 bg-[#FAF9F6]">
        <div className="container mx-auto px-6 md:px-8 max-w-5xl">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="text-3xl md:text-4xl font-serif text-[#595643] mb-3 md:mb-4">
              Or send a message
            </h2>
            <p className="text-[#595643] text-base md:text-lg font-light max-w-2xl mx-auto">
              If you are not ready to book a time yet, you are welcome to get in
              touch with any questions or reflections.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="bg-white p-8 md:p-10 rounded-lg shadow-md border border-[#A98786]/20">
              <form
                onSubmit={handleSubmit}
                className="space-y-6 md:space-y-7"
              >
                <div>
                  <label className="block text-sm font-medium text-[#595643] mb-3">
                    Name{" "}
                    <span className="text-gray-400 font-normal">
                      (required)
                    </span>
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Input
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        className="w-full bg-white border-gray-300 transition-all duration-300 focus:border-[#A98786] focus:ring-[#A98786]"
                      />
                      <p className="text-xs text-[#8C8779] mt-2">
                        First name
                      </p>
                    </div>
                    <div>
                      <Input
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        className="w-full bg-white border-gray-300 transition-all duration-300 focus:border-[#A98786] focus:ring-[#A98786]"
                      />
                      <p className="text-xs text-[#8C8779] mt-2">Last name</p>
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-[#595643] mb-3"
                  >
                    Email{" "}
                    <span className="text-gray-400 font-normal">
                      (required)
                    </span>
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-white border-gray-300 transition-all duration-300 focus:border-[#A98786] focus:ring-[#A98786]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-[#595643] mb-3"
                  >
                    Message{" "}
                    <span className="text-gray-400 font-normal">
                      (required)
                    </span>
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full resize-none bg-white border-gray-300 transition-all duration-300 focus:border-[#A98786] focus:ring-[#A98786]"
                  />
                </div>

                <div className="flex justify-center md:justify-start pt-2">
                  <Button
                    type="submit"
                    className="bg-[#A98786] hover:bg-[#8a716f] text-white font-normal px-10 md:px-12 py-3 rounded transition-all duration-300 hover:shadow-lg hover:scale-105"
                  >
                    Send message
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
