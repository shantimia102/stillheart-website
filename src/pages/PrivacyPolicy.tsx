import { Helmet } from "react-helmet";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-[#FAF9F6] font-body">
      <Helmet>
        <title>Privacy Policy | Still Heart Psychology</title>
        <meta name="description" content="Privacy policy for Still Heart Psychology telehealth services." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <Navigation />

      <div className="container mx-auto px-6 py-20 max-w-4xl">
        <h1 className="text-4xl font-serif text-[#595643] mb-8 text-center">
          Privacy Policy
        </h1>
        
        <div className="space-y-8 text-[15px] text-[#595643] leading-relaxed">
          <p className="text-sm text-gray-500">
            <strong>Last Updated:</strong> January 30, 2026
          </p>

          <section>
            <h2 className="text-2xl font-serif text-[#595643] mb-4">Overview</h2>
            <p>
              Still Heart Psychology is committed to protecting your privacy and maintaining the confidentiality of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website and services.
            </p>
            <p className="mt-4">
              <strong>Practitioner:</strong> Cara Mueller<br/>
              <strong>AHPRA Registration:</strong> PSY0001957377<br/>
              <strong>ABN:</strong> 11284100501<br/>
              <strong>Contact:</strong> cara@stillheart.space
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#595643] mb-4">Information We Collect</h2>
            
            <h3 className="text-xl font-serif text-[#A98786] mb-3 mt-6">Personal Information</h3>
            <p>When you book a session or contact us, we may collect:</p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Name and contact details (email, phone number)</li>
              <li>Date of birth and basic demographic information</li>
              <li>Health information relevant to your care</li>
              <li>Payment and billing information</li>
              <li>Session notes and clinical records</li>
            </ul>

            <h3 className="text-xl font-serif text-[#A98786] mb-3 mt-6">Website Usage Information</h3>
            <p>We use Google Analytics to understand how visitors use our website. This includes:</p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Pages visited and time spent on pages</li>
              <li>Device type, browser, and operating system</li>
              <li>General location (city/country level)</li>
              <li>How you arrived at our website (referral source)</li>
            </ul>
            <p className="mt-3">
              This information is anonymized and does not personally identify you. You can opt out of Google Analytics tracking using browser settings or extensions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#595643] mb-4">How We Use Your Information</h2>
            <p>Your personal information is used to:</p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Provide psychological services and maintain your clinical records</li>
              <li>Communicate with you about appointments and care</li>
              <li>Process payments and maintain billing records</li>
              <li>Comply with legal and professional obligations</li>
              <li>Improve our website and services (via anonymized analytics)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#595643] mb-4">Confidentiality and Clinical Records</h2>
            <p>
              As a registered psychologist, I am bound by the Australian Health Practitioner Regulation Agency (AHPRA) Code of Conduct and the Australian Psychological Society Code of Ethics regarding confidentiality.
            </p>
            <p className="mt-4">
              Your clinical information is stored securely and kept strictly confidential, except where:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>You provide written consent for disclosure</li>
              <li>Required by law (e.g., court order, subpoena)</li>
              <li>There is a serious and imminent threat to your safety or the safety of others</li>
              <li>Disclosure is necessary to prevent or lessen a serious threat to public health or safety</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#595643] mb-4">Data Storage and Security</h2>
            <p>
              Clinical records are stored securely using encrypted, HIPAA-compliant platforms. Website data is hosted on secure servers. We implement appropriate technical and organizational measures to protect your information.
            </p>
            <p className="mt-4">
              Records are retained for a minimum of 7 years as required by Australian professional standards, or longer if clinically indicated or legally required.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#595643] mb-4">Third-Party Services</h2>
            <p>We use the following third-party services that may process your information:</p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li><strong>Coviu:</strong> Secure telehealth platform for video sessions</li>
              <li><strong>Stripe:</strong> Payment processing (via Coviu)</li>
              <li><strong>Google Analytics:</strong> Website usage analytics (anonymized)</li>
              <li><strong>Email provider:</strong> Secure email communication</li>
            </ul>
            <p className="mt-4">
              These services have their own privacy policies and security measures. We only share the minimum information necessary for providing services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#595643] mb-4">Your Rights</h2>
            <p>Under Australian privacy law, you have the right to:</p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Access your personal information and clinical records</li>
              <li>Request corrections to inaccurate information</li>
              <li>Request deletion of your information (subject to legal retention requirements)</li>
              <li>Withdraw consent for use of your information (where applicable)</li>
              <li>Lodge a complaint with the Office of the Australian Information Commissioner (OAIC)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#595643] mb-4">Cookies and Tracking</h2>
            <p>
              Our website uses cookies to improve your experience and analyze site usage. By continuing to use this website, you consent to our use of cookies in accordance with this policy.
            </p>
            <p className="mt-4">
              You can control cookies through your browser settings. Note that disabling cookies may affect website functionality.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#595643] mb-4">Updates to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated "Last Updated" date. Continued use of our services after changes constitutes acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#595643] mb-4">Contact</h2>
            <p>
              If you have questions about this Privacy Policy or wish to exercise your privacy rights, please contact:
            </p>
            <p className="mt-4">
              <strong>Cara Mueller</strong><br/>
              Email: cara@stillheart.space<br/>
              Website: stillheart.space
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
