import React from "react";
import { Helmet } from "react-helmet";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { WRITINGS_INTRO, getPostsForLanding } from "@/content/posts";
import { useEffect, useRef } from "react";

const Blog = () => {
  const landingPosts = getPostsForLanding();
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("fade-in-visible");
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -80px 0px" }
    );

    const sections = document.querySelectorAll(".fade-in-section");
    sections.forEach((section) => observerRef.current?.observe(section));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <>
      {/* Paper background with warm cream overlay */}
      <div 
  className="min-h-screen relative" 
  style={{ 
    backgroundColor: '#FAF8F4'
  }}
>

        {/* Content */}
        <div className="relative z-10">
          <Helmet>
            <title>Writings | Still Heart Psychology</title>
            <meta
              name="description"
              content="Notes from Practice: reflections and invitations to support emotional healing and nervous system safety."
            />
            <meta property="og:title" content="Writings | Still Heart Psychology" />
            <meta
              property="og:description"
              content="Notes from Practice: reflections and invitations to support emotional healing and nervous system safety."
            />
            <meta property="og:image" content={WRITINGS_INTRO.banner.src} />
          </Helmet>

          <Navigation />

          {/* Hero Banner - full width like other pages */}
          <section className="h-[60vh] md:h-[70vh] flex items-center justify-center bg-cover bg-center relative">
            <img
              src="/writings/blog-hero.webp"
              alt={WRITINGS_INTRO.banner.alt}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#FAF8F4]/20" />
            <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif text-[#595643] mb-6 leading-tight" style={{ fontWeight: 400 }}>
                {WRITINGS_INTRO.pageTitle}
              </h1>
              <p className="text-lg md:text-xl text-[#595643]/90 leading-relaxed font-serif" style={{ fontWeight: 300 }}>
                {WRITINGS_INTRO.pageIntro}
              </p>
            </div>
          </section>

          {/* Articles List - with postage stamp images to the right */}
          <section className="max-w-3xl mx-auto px-6 pt-24 pb-24 md:pb-32">
            <div className="space-y-16 md:space-y-20">
              {landingPosts.map((post, index) => (
                <article key={post.slug} className="fade-in-section">
                  <Link to={`/blog/${post.slug}`} className="group block">
                    <div className="flex gap-6 items-start">
                      {/* Text content */}
                      <div className="flex-1">
                        {/* Title */}
                        <h2 className="text-2xl md:text-3xl font-serif text-[#595643] mb-3 leading-tight group-hover:text-[#A98786] transition-colors duration-300" style={{ fontWeight: 400 }}>
                          {post.title}
                        </h2>
                        
                        {/* Excerpt */}
                        <p className="text-base md:text-lg text-[#595643]/80 leading-relaxed mb-4 font-serif" style={{ fontWeight: 300, lineHeight: '1.7' }}>
                          {post.excerpt}
                        </p>

                        {/* Read link */}
                        <span className="text-sm text-[#A98786] font-sans uppercase tracking-wider group-hover:text-[#8B6F6E] transition-colors" style={{ fontSize: '0.85rem', letterSpacing: '0.1em' }}>
                          Read →
                        </span>
                      </div>

                      {/* Postage stamp image - small, to the right */}
                      <div className="flex-shrink-0">
                        <img
                          src={post.heroImage.src}
                          alt={post.heroImage.alt}
                          className="w-24 md:w-32 opacity-85 group-hover:opacity-100 transition-opacity duration-300"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </Link>

                  {/* Divider between articles */}
                  {index < landingPosts.length - 1 && (
                    <div className="mt-12 md:mt-16 h-px bg-gradient-to-r from-transparent via-[#595643]/10 to-transparent" />
                  )}
                </article>
              ))}
            </div>
          </section>

          <Footer />
        </div>
      </div>
    </>
  );
};

export default Blog;