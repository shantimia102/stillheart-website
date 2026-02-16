import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#FAF9F6] font-body flex flex-col">
      <Navigation />
      
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="text-center max-w-2xl">
          <h1 className="text-6xl md:text-8xl font-serif text-[#595643] mb-6">
            404
          </h1>
          
          <h2 className="text-2xl md:text-3xl font-serif text-[#595643] mb-6">
            Page Not Found
          </h2>
          
          <p className="text-base md:text-lg text-[#595643] leading-relaxed mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>
          
          <Link
            to="/"
            className="inline-block px-8 py-3 bg-[#A98786] text-white text-sm tracking-wider uppercase hover:bg-[#8C6E6D] transition-colors duration-200"
          >
            Return Home
          </Link>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default NotFound;
