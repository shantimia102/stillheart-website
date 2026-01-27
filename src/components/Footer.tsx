const Footer = () => {
  return (
    <footer className="bg-[#F5F1E8]">
      <div className="container mx-auto px-6 md:px-8 max-w-7xl">
        {/* Single row: Navigation centred */}
        <div className="py-8 md:py-6 flex flex-col md:flex-row md:items-center md:justify-center gap-6">
          
          {/* Navigation Links */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-8 text-[#595643] text-sm">
            <a href="/" className="hover:text-[#A98786] transition-colors">Home</a>
            <a href="/offerings" className="hover:text-[#A98786] transition-colors">Offerings</a>
            <a href="/about" className="hover:text-[#A98786] transition-colors">About</a>
            <a href="/approach" className="hover:text-[#A98786] transition-colors">Approach</a>
            <a href="/contact" className="hover:text-[#A98786] transition-colors">Contact</a>
          </div>
        </div>
        
        {/* Copyright - separate row, centred, no border */}
        <div className="pb-6 text-center">
          <p className="text-[#8C8779] text-xs">
            © {new Date().getFullYear()} Still Heart
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;