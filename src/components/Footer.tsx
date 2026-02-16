import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#F5F1E8]">
      <div className="container mx-auto px-6 md:px-8 lg:px-12 max-w-7xl py-10 md:py-12">
        
        {/* Three-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-12 mb-8">
          
          {/* Left Column - Navigation Links (no legal links here) */}
          <div className="flex flex-col space-y-2 text-sm text-[#595643]">
            <a href="/" className="hover:text-[#A98786] transition-colors">Home</a>
            <a href="/offerings" className="hover:text-[#A98786] transition-colors">Offerings</a>
            <a href="/about" className="hover:text-[#A98786] transition-colors">About</a>
            <a href="/approach" className="hover:text-[#A98786] transition-colors">Approach</a>
            <a href="/contact" className="hover:text-[#A98786] transition-colors">Contact</a>
          </div>

          {/* Centre Column - Logo, Tagline, AHPRA, Copyright */}
          <div className="flex flex-col items-center text-center space-y-3">
            <img 
              src="/stillheart-logo.png" 
              alt="Still Heart Logo" 
              className="h-12 w-auto"
            />
            <p className="text-sm text-[#595643] uppercase tracking-wider">
              Still Heart | Online Psychology Services
            </p>
            <p className="text-xs text-[#8C8779]">
              AHPRA Registration: PSY0002548169
            </p>
            <p className="text-xs text-[#8C8779]">
              © {new Date().getFullYear()} Still Heart Psychology
            </p>
          </div>

          {/* Right Column - Crisis Services */}
          <div className="text-sm text-right text-[#595643] space-y-2">
            <p className="text-xs leading-relaxed mb-3">
              Still Heart Psychology is not a crisis service. For emergencies, please call <strong className="font-bold">000</strong>. For crisis support, please call:
            </p>
            <div className="space-y-2 text-xs">
              <div>
                <strong className="font-bold">Beyond Blue</strong>: <strong className="font-bold">1300 22 4636</strong> or{' '}
                <a 
                  href="https://www.beyondblue.org.au/get-support/get-immediate-support" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#A98786] hover:underline font-bold"
                >
                  chat online
                </a>
              </div>
              <div>
                <strong className="font-bold">Lifeline</strong>: <strong className="font-bold">13 11 14</strong> or{' '}
                <a 
                  href="https://www.lifeline.org.au/crisis-chat/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#A98786] hover:underline font-bold"
                >
                  chat online
                </a>
              </div>
              <div>
                <strong className="font-bold">Suicide Call Back Service</strong>: <strong className="font-bold">1300 659 467</strong>
              </div>
            </div>
          </div>

        </div>

        {/* Full-width horizontal line */}
        <div className="border-t border-[#D4C9B8] pt-6">
  {/* Legal links in a single centred row */}
  <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-xs text-[#8C8779]">
    <Link to="/privacy" className="hover:text-[#A98786] transition-colors">Privacy Policy</Link>
    <span className="text-[#D4C9B8]">•</span>
    <Link to="/terms" className="hover:text-[#A98786] transition-colors">Terms of Service</Link>
    <span className="text-[#D4C9B8]">•</span>
    <Link to="/credits" className="hover:text-[#A98786] transition-colors">Image Credits</Link>
  </div>
</div>

      </div>
    </footer>
  );
};

export default Footer;