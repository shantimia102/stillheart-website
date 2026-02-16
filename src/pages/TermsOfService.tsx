import { Helmet } from "react-helmet";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-[#FAF9F6] font-body">
      <Helmet>
        <title>Terms of Service | Still Heart Psychology</title>
        <meta name="description" content="Terms of service for Still Heart Psychology online psychological services." />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <Navigation />

      <div className="container mx-auto px-6 py-20 max-w-4xl">
        <h1 className="text-4xl font-serif text-[#595643] mb-8 text-center">
          Terms of Service
        </h1>
        
        <div className="space-y-8 text-[15px] text-[#595643] leading-relaxed">
          <p className="text-sm text-gray-500">
            <strong>Last Updated:</strong> January 30, 2026
          </p>

          <section>
            <h2 className="text-2xl font-serif text-[#595643] mb-4">Agreement to Terms</h2>
            <p>
              By accessing Still Heart Psychology services, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree with any part of these terms, please do not use our services.
            </p>
            <p className="mt-4">
              <strong>Provider:</strong> Cara Mueller, Psychologist<br/>
              <strong>AHPRA Registration:</strong> PSY0001957377<br/>
              <strong>ABN:</strong> 11284100501
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#595643] mb-4">Services Provided</h2>
            <p>
              Still Heart Psychology provides online psychological therapy services via secure telehealth platform. Services include:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Individual therapy</li>
              <li>Relationship support</li>
              <li>Spiritual integration support</li>
              <li>Additional specialised support as discussed</li>
            </ul>
            <p className="mt-4">
              All services are provided in accordance with AHPRA standards and the Australian Psychological Society Code of Ethics.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#595643] mb-4">Professional Relationship</h2>
            <p>
              The relationship between practitioner and client is professional and therapeutic in nature. Services are provided as general psychological support and do not constitute:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Emergency or crisis intervention services</li>
              <li>Medical diagnosis or treatment</li>
              <li>Legal advice or forensic evaluation</li>
              <li>Guaranteed outcomes or results</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#595643] mb-4">Emergency Services</h2>
            <div className="bg-[#A98786]/10 border-l-4 border-[#A98786] p-6 my-4">
              <p className="font-semibold text-[#595643] mb-3">
                IMPORTANT: This is not an emergency service.
              </p>
              <p>
                If you are experiencing a mental health emergency or are in immediate danger, please:
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-3">
                <li>Call 000 (emergency services)</li>
                <li>Go to your nearest hospital emergency department</li>
                <li>Contact Lifeline: 13 11 14 (24/7 crisis support)</li>
                <li>Contact Beyond Blue: 1300 22 4636</li>
                <li>Contact Suicide Call Back Service: 1300 659 467</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#595643] mb-4">Booking and Attendance</h2>
            
            <h3 className="text-xl font-serif text-[#A98786] mb-3 mt-6">Scheduling</h3>
            <p>
              Sessions are scheduled by mutual agreement via email. You will receive confirmation of your appointment time.
            </p>

            <h3 className="text-xl font-serif text-[#A98786] mb-3 mt-6">Cancellation Policy</h3>
            <p className="mb-3">
              We understand that unexpected situations can arise. If you need to cancel your appointment:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>More than 48 hours in advance, there will be no charge.</li>
              <li>Within 48 hours, 50% of the session fee will be charged.</li>
              <li>Within 24 hours, the full session fee will be incurred.</li>
            </ul>
            <p className="mt-4">
              Cancellation fees are implemented to maintain a respectful and productive therapeutic environment. Consistent attendance supports effective therapy, and psychologists dedicate time to session preparation. Late cancellations prevent appointment slots from being filled by others who may need support.
            </p>

            <h3 className="text-xl font-serif text-[#A98786] mb-3 mt-6">No-Shows</h3>
            <p>
              If something comes up and you are unable to attend your appointment, we understand. However, we will need to charge the full session fee before you can reschedule.
            </p>

            <h3 className="text-xl font-serif text-[#A98786] mb-3 mt-6">Late Attendance</h3>
            <p>
              We recognise that delays can happen. However, to respect all our clients, we will end your session at the originally scheduled time.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#595643] mb-4">Fees and Payment</h2>
            
            <h3 className="text-xl font-serif text-[#A98786] mb-3 mt-6">Session Fees</h3>
            <p>
              Payment is required prior to your scheduled session. This ensures your appointment is confirmed and reserved for you.
            </p>
            
            <p>
              Current session fees are listed on the website. Fees are reviewed periodically and you will be notified of any changes.
            </p>

            <h3 className="text-xl font-serif text-[#A98786] mb-3 mt-6">Payment Methods</h3>
            <p>
              Payment can be made via:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Credit/debit card via Stripe (through Coviu platform)</li>
              <li>Bank transfer (invoice provided)</li>
              <li>PayPal (invoice provided)</li>
            </ul>

            <h3 className="text-xl font-serif text-[#A98786] mb-3 mt-6">Payment Terms</h3>
            <p>
              Payment is requested at the time of booking. Receipts will be provided for your records.
            </p>

            <h3 className="text-xl font-serif text-[#A98786] mb-3 mt-6">Medicare Rebates</h3>
            <p>
              Medicare rebates are not available. Fees are set to support accessible, ongoing deep therapeutic work.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#595643] mb-4">Telehealth Requirements</h2>
            <p>
              For online sessions, you are responsible for:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Having a reliable internet connection and suitable device</li>
              <li>Being in a private, confidential space during sessions</li>
              <li>Being in a safe location (address must be provided for emergency purposes)</li>
              <li>Testing your technology before the session</li>
              <li>Contacting me if you experience technical difficulties</li>
            </ul>
            <p className="mt-4">
              Sessions use Coviu, a secure, HIPAA-compliant telehealth platform. You will receive a session link via email.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#595643] mb-4">Confidentiality</h2>
            <p>
              All information shared in therapy is confidential, except where:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>You provide written consent for disclosure</li>
              <li>Required by law (e.g., court order)</li>
              <li>There is serious risk of harm to yourself or others</li>
              <li>There is suspicion of child abuse or neglect</li>
            </ul>
            <p className="mt-4">
              See our Privacy Policy for full details on how your information is handled.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#595643] mb-4">Client Responsibilities</h2>
            <p>
              As a client, you agree to:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Provide accurate information about your health and circumstances</li>
              <li>Inform me of any changes in your mental health or circumstances</li>
              <li>Attend sessions in a sober state (not under the influence of alcohol or non-prescribed drugs)</li>
              <li>Treat the practitioner and therapeutic space with respect</li>
              <li>Inform me if you are working with other healthcare providers</li>
              <li>Take responsibility for your own wellbeing between sessions</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#595643] mb-4">Termination of Services</h2>
            <p>
              Either party may terminate the therapeutic relationship at any time. Where possible, we will discuss termination and I can provide referrals to other practitioners if appropriate.
            </p>
            <p className="mt-4">
              I reserve the right to terminate services if:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>You repeatedly miss appointments without notice</li>
              <li>Fees remain unpaid</li>
              <li>You engage in threatening or abusive behavior</li>
              <li>I determine that I am not the appropriate provider for your needs</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#595643] mb-4">Complaints and Feedback</h2>
            <p>
              If you have concerns about services provided, please contact me directly at cara@stillheart.space. I am committed to resolving concerns professionally and respectfully.
            </p>
            <p className="mt-4">
              You also have the right to lodge a formal complaint with:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Australian Health Practitioner Regulation Agency (AHPRA): www.ahpra.gov.au</li>
              <li>Australian Psychological Society (APS) Ethics Committee</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#595643] mb-4">Limitation of Liability</h2>
            <p>
              While I provide professional psychological services to the best of my ability, I cannot guarantee specific outcomes. You acknowledge that therapy involves effort and commitment, and results vary between individuals.
            </p>
            <p className="mt-4">
              I am not liable for decisions you make outside of sessions, nor for outcomes beyond my reasonable control.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#595643] mb-4">Changes to Terms</h2>
            <p>
              These terms may be updated from time to time. Material changes will be communicated to you. Continued use of services after changes constitutes acceptance of updated terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#595643] mb-4">Governing Law</h2>
            <p>
              These terms are governed by the laws of Australia. Any disputes will be subject to the jurisdiction of Australian courts.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-serif text-[#595643] mb-4">Contact</h2>
            <p>
              If you have questions about these Terms of Service, please contact:
            </p>
            <p className="mt-4">
              <strong>Cara Mueller</strong><br/>
              Email: cara@stillheart.space<br/>
              Website: stillheart.space
            </p>
          </section>

          <section className="bg-[#FAF9F6] border-t border-[#d4c5b9] pt-8 mt-12">
            <p className="text-sm text-[#8C8779] italic">
              By booking a session with Still Heart Psychology, you acknowledge that you have read, understood, and agree to these Terms of Service.
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default TermsOfService;