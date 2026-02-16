import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

// TypeScript declarations for Google Analytics
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
  }
}

const CookieConsent = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Check if user has already consented
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setShowBanner(false);
    
    // Enable Google Analytics
    if (window.gtag) {
      window.gtag('consent', 'update', {
        'analytics_storage': 'granted'
      });
    }
  };

  const declineCookies = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg">
      <div className="container mx-auto px-6 py-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex-1">
            <p className="text-sm text-[#595643] leading-relaxed">
              We use cookies to improve your experience and understand how our website is used. 
              By continuing to use this site, you consent to our use of cookies. 
              <a href="/privacy" className="text-[#A98786] hover:underline ml-1">
                Learn more
              </a>
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={declineCookies}
              className="text-sm text-[#595643] hover:text-[#A98786] transition-colors px-4 py-2"
            >
              Decline
            </button>
            <button
              onClick={acceptCookies}
              className="text-sm bg-[#A98786] text-white px-6 py-2 hover:bg-[#8C6E6D] transition-colors"
            >
              Accept
            </button>
            <button
              onClick={declineCookies}
              className="text-[#595643] hover:text-[#A98786] transition-colors p-1"
              aria-label="Close"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;