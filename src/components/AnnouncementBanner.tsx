import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useBanner } from '@/contexts/BannerContext';

const AnnouncementBanner = () => {
  const [showBanner, setShowBanner] = useState(false);
  const { setIsBannerVisible } = useBanner();

  useEffect(() => {
    // Check if user has already closed the banner
    const bannerClosed = sessionStorage.getItem('announcement-banner-closed');
    if (!bannerClosed) {
      setShowBanner(true);
      setIsBannerVisible(true);
    } else {
      setShowBanner(false);
      setIsBannerVisible(false);
    }
  }, [setIsBannerVisible]);

  useEffect(() => {
    // Add/remove padding to body based on banner visibility
    if (showBanner) {
      document.body.style.paddingTop = '48px';
    } else {
      document.body.style.paddingTop = '0';
    }

    return () => {
      document.body.style.paddingTop = '0';
    };
  }, [showBanner]);

  const closeBanner = () => {
    sessionStorage.setItem('announcement-banner-closed', 'true');
    setShowBanner(false);
    setIsBannerVisible(false);
  };

  if (!showBanner) return null;

  return (
    <div data-announcement-banner className="fixed top-0 left-0 right-0 z-[100] bg-[#A98786] text-white shadow-md">
      <div className="container mx-auto px-6 py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1 text-center">
            <p className="text-sm md:text-base font-body">
              <span className="font-medium">Currently accepting new clients for 2026</span>
              <span className="hidden sm:inline"> • Online sessions available</span>
            </p>
          </div>
          
          <button
            onClick={closeBanner}
            className="text-white hover:text-[#FAF9F6] transition-colors p-1 flex-shrink-0"
            aria-label="Close announcement"
          >
            <X size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementBanner;