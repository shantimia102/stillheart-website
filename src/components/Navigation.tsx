import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

const Navigation = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [hoverTimeout, setHoverTimeout] = useState<NodeJS.Timeout | null>(null);
  const [bannerHeight, setBannerHeight] = useState(0);
  
  const navItems = [
    { name: "HOME", path: "/" },
    { name: "OFFERINGS", path: "/offerings" },
    { 
  name: "ABOUT", 
  path: "/about",
  dropdown: [
    { name: "Meet Me", path: "/about" },
    { name: "Approach", path: "/approach" },
    { name: "Pricing & Policies", path: "/pricing" }
  ]
    },
    { name: "WRITINGS", path: "/blog" },
    { name: "CONTACT", path: "/contact" },
  ];

  // Check for banner presence by looking for element with specific class/id
  useEffect(() => {
    const updateBannerHeight = () => {
      // Look for the announcement banner in the DOM
      const banner = document.querySelector('[data-announcement-banner]');
      if (banner) {
        setBannerHeight(banner.clientHeight);
      } else {
        setBannerHeight(0);
      }
    };

    // Check immediately
    updateBannerHeight();

    // Set up observer to watch for banner changes
    const observer = new MutationObserver(updateBannerHeight);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    // Also check on window resize
    window.addEventListener('resize', updateBannerHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateBannerHeight);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const handleAboutEnter = () => {
    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
      setHoverTimeout(null);
    }
    setIsAboutOpen(true);
  };

  const handleAboutLeave = () => {
    const timeout = setTimeout(() => {
      setIsAboutOpen(false);
    }, 150);
    setHoverTimeout(timeout);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav 
      className={`fixed left-0 right-0 z-50 transition-all duration-300 bg-white border-b border-gray-200 ${
        isScrolled ? 'shadow-md' : 'shadow-sm'
      }`}
      style={{ top: `${bannerHeight}px` }}
    >
      <div className="container mx-auto px-4 md:px-6 py-2 md:py-3">
        <div className="flex items-center justify-between">
          <Link 
            to="/" 
            className="flex items-center gap-2 md:gap-3 hover:opacity-80 transition-opacity group"
          >
            <img 
              src="/stillheart-logo.png" 
              alt="Still Heart logo" 
              className="w-8 h-8 md:w-10 md:h-10 lg:w-11 lg:h-11 opacity-90 group-hover:opacity-100 transition-opacity"
            />
            
            <span className="text-lg md:text-xl lg:text-2xl font-serif text-[#C6A45E]">
              Still Heart Psychology
            </span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {navItems.map((item) => (
              item.dropdown ? (
                <div 
                  key={item.name}
                  className="relative"
                  onMouseEnter={handleAboutEnter}
                  onMouseLeave={handleAboutLeave}
                >
                  <button
                    className={`text-xs lg:text-sm tracking-widest transition-all duration-200 text-[#C6A45E] flex items-center gap-1 ${
                      location.pathname === item.path || location.pathname === '/approach'
                        ? "border-b border-[#C6A45E] pb-1"
                        : "hover:opacity-70"
                    }`}
                  >
                    {item.name}
                    <ChevronDown className="w-3 h-3" />
                  </button>
                  
                  {isAboutOpen && (
                    <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-sm border border-gray-100 py-2 z-50">
                      {item.dropdown.map((subItem) => (
                        <Link
                          key={subItem.path}
                          to={subItem.path}
                          className={`block px-4 py-2 text-sm text-[#595643] hover:bg-[#FAF9F6] transition-colors ${
                            location.pathname === subItem.path ? 'bg-[#FAF9F6] font-medium' : ''
                          }`}
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`text-xs lg:text-sm tracking-widest transition-all duration-200 text-[#C6A45E] ${
                    location.pathname === item.path
                      ? "border-b border-[#C6A45E] pb-1"
                      : "hover:opacity-70"
                  }`}
                >
                  {item.name}
                </Link>
              )
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 text-[#C6A45E] hover:bg-gray-50 rounded transition-colors"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 top-[57px] bg-white z-40 overflow-y-auto" style={{ marginTop: `${bannerHeight}px` }}>
            <div className="flex flex-col py-6 px-6 space-y-2">
              {navItems.map((item) => (
                item.dropdown ? (
                  <div key={item.name} className="border-b border-gray-100">
                    <div className="text-xs tracking-widest text-gray-400 py-2 pl-4">
                      {item.name}
                    </div>
                    {item.dropdown.map((subItem) => (
                      <Link
                        key={subItem.path}
                        to={subItem.path}
                        onClick={closeMobileMenu}
                        className={`text-sm tracking-wide transition-colors duration-200 py-3 block ${
                          location.pathname === subItem.path
                            ? "text-[#C6A45E] font-medium border-l-2 border-[#A98786] pl-6"
                            : "text-gray-600 hover:text-[#C6A45E] pl-6"
                        }`}
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={closeMobileMenu}
                    className={`text-sm tracking-widest transition-colors duration-200 py-4 border-b border-gray-100 ${
                      location.pathname === item.path
                        ? "text-[#C6A45E] font-medium border-l-2 border-[#A98786] pl-4"
                        : "text-gray-600 hover:text-[#C6A45E] pl-4"
                    }`}
                  >
                    {item.name}
                  </Link>
                )
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;