import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BannerProvider } from "@/contexts/BannerContext";  // ADD THIS IMPORT
import ScrollToTop from "./ScrollToTop";
import Home from "./pages/Home";
import Offerings from "./pages/Offerings";
import About from "./pages/About";
import Approach from "./pages/Approach";
import Pricing from "./pages/Pricing";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import NotFound from "./pages/NotFound";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import Credits from "./pages/Credits";
import AnnouncementBanner from "@/components/AnnouncementBanner";
import CookieConsent from "@/components/CookieConsent";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BannerProvider>  {/* ADD THIS - WRAPS EVERYTHING */}
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <AnnouncementBanner />
          <CookieConsent />
          <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/offerings" element={<Offerings />} />
  <Route path="/about" element={<About />} />
  <Route path="/approach" element={<Approach />} />
  <Route path="/pricing" element={<Pricing />} />
  <Route path="/contact" element={<Contact />} />
  <Route path="/blog" element={<Blog />} />
  <Route path="/blog/:slug" element={<BlogPost />} />
  <Route path="/privacy" element={<PrivacyPolicy />} />
  <Route path="/terms" element={<TermsOfService />} />
  <Route path="/credits" element={<Credits />} />
  <Route path="*" element={<NotFound />} />
</Routes>
        </BrowserRouter>
      </TooltipProvider>
    </BannerProvider>  {/* CLOSE IT HERE */}
  </QueryClientProvider>
);

export default App;