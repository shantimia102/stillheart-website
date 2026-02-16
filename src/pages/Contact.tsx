import { Helmet } from "react-helmet";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import EnquiryForm from "@/components/EnquiryForm";

const Contact = () => {
  return (
    <div className="min-h-screen bg-[#FAF9F6] font-body">
      <Helmet>
        <title>Contact Still Heart | Online Therapy Australia</title>
        <meta
          name="description"
          content="Contact Still Heart to book online therapy sessions or send an enquiry."
        />
      </Helmet>

      <Navigation />

      {/* Hero - with animation and text positioned 75% down */}
      <section className="relative h-screen w-full overflow-hidden flex items-end">
        <div 
          className="absolute inset-0 bg-cover bg-center will-change-transform"
          style={{ 
            backgroundImage: "url('/elephants.webp')",
            transform: 'translateZ(0)'
          }}
        >
          <div className="absolute inset-0 bg-[#F5F1E8]/60 pointer-events-none" />
        </div>

        {/* Hero text - positioned 75% down (25% up from bottom) */}
        <div className="relative z-10 text-center px-6 md:px-8 pb-[25vh] w-full fade-in-on-load">
          <h1 className="font-amalfi text-4xl md:text-5xl lg:text-6xl text-[#595643] leading-tight">
            Get in touch
          </h1>
        </div>
      </section>

      {/* Enquiry Form Section */}
      <section className="pt-10 pb-16 md:pt-12 md:pb-20 bg-white">
        <div className="container mx-auto px-6 md:px-8">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-3xl md:text-4xl font-amalfi text-[#A98786] mb-4">
              Request a Session
            </h2>
            <p className="text-[#595643] text-base md:text-lg font-light max-w-2xl mx-auto">
              Share a little about what you are looking for, along with your
              preferred days and times. Your request will be reviewed and accommodated where possible, or we can find another option together.
            </p>
            <p>General enquiries are also welcome.
            </p>
          </div>

          {/* Form wrapper */}
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#FAF9F6] p-8 md:p-10 rounded-lg shadow-md border border-[#A98786]/20">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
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

export default Contact;