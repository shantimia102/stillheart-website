import React from "react";
import { Helmet } from "react-helmet";
import { useParams, Navigate, Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { getPostBySlug, getPostsForLanding } from "@/content/posts";
import type { BlogPost } from "@/content/posts";

function renderContent(blocks: BlogPost["content"], customQuote?: { text: string; author?: string; position: number }) {
  if (!blocks) return null;

  return blocks.map((b, idx) => {
    // Render the current content block
    let contentBlock;
    
    if (b.type === "h2") {
      contentBlock = (
        <React.Fragment key={idx}>
          {/* Simple line divider before section headings */}
          <div className="my-12 md:my-16 h-px bg-gradient-to-r from-transparent via-[#595643]/10 to-transparent" />
          <h2 className="text-xl md:text-2xl font-sans text-[#595643] mb-6 mt-8" style={{ fontWeight: 400, letterSpacing: '0.01em' }}>
            {b.text}
          </h2>
        </React.Fragment>
      );
    } else if (b.type === "ul") {
      contentBlock = (
        <ul key={idx} className="my-8 space-y-4 pl-0">
          {b.items.map((it, i) => (
            <li key={i} className="text-base md:text-lg text-[#595643]/85 font-serif relative pl-6" style={{ fontWeight: 300, lineHeight: '1.7' }}>
              <span className="absolute left-0 text-[#A98786] text-xl" style={{ top: '0.1em' }}>•</span>
              {it}
            </li>
          ))}
        </ul>
      );
    } else if (b.type === "pullquote") {
      contentBlock = (
        <div key={idx} className="my-10 md:my-12 py-8 px-6 md:px-10 border-l-2 border-[#A98786] bg-[#F5F1E8]/30">
          <p className="text-lg md:text-xl text-[#595643] font-serif italic leading-relaxed" style={{ fontWeight: 300, lineHeight: '1.7' }}>
            {b.text}
          </p>
        </div>
      );
    } else {
      // Regular paragraph
      contentBlock = (
        <p key={idx} className="mb-6 text-base md:text-lg text-[#595643]/90 font-serif" style={{ fontWeight: 300, lineHeight: '1.7' }}>
          {b.text}
        </p>
      );
    }

    // Check if we should insert the custom quote after this block
    if (customQuote && idx === customQuote.position) {
      return (
        <React.Fragment key={idx}>
          {contentBlock}
          {/* Custom quote */}
          <div className="my-12 md:my-16 py-10 border-t border-b border-[#595643]/15">
            <blockquote className="text-center max-w-xl mx-auto">
              <p className="text-lg md:text-xl text-[#595643] font-serif italic leading-relaxed" style={{ fontWeight: 300, lineHeight: '1.7' }}>
                {customQuote.text}
              </p>
              {customQuote.author && (
                <footer className="text-sm text-[#595643]/60 font-sans uppercase tracking-wider mt-4" style={{ fontSize: '0.85rem', letterSpacing: '0.1em' }}>
                  {customQuote.author}
                </footer>
              )}
            </blockquote>
          </div>
        </React.Fragment>
      );
    }

    return contentBlock;
  });
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;
  
  // Get all posts for navigation
  const allPosts = getPostsForLanding();
  const currentIndex = allPosts.findIndex(p => p.slug === slug);
  const prevPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;

  if (!slug || !post) return <Navigate to="/blog" replace />;

  // Share functionality
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareTitle = post.title;
  const shareText = post.excerpt;

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: currentUrl,
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    }
  };

  const shareLinks = {
    email: `mailto:?subject=${encodeURIComponent(shareTitle)}&body=${encodeURIComponent(shareText + '\n\n' + currentUrl)}`,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(shareTitle + '\n\n' + currentUrl)}`,
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(currentUrl)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
  };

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
            <title>{post.seo.title}</title>
            <meta name="description" content={post.seo.description} />
            <meta property="og:title" content={post.seo.title} />
            <meta property="og:description" content={post.seo.description} />
            <meta property="og:image" content={post.heroImage.src} />
          </Helmet>

          <Navigation />

          {/* Slim Hero Banner */}
          <section className="h-[30vh] md:h-[35vh] flex items-center justify-center bg-cover bg-center relative">
            <img
              src="/writings/blog-hero.webp"
              alt="Ocean banner"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-white/45" />
          </section>

          {/* Article Content */}
          <main className="mx-auto max-w-2xl px-6 py-16 md:py-20">
            {/* Title */}
            <header className="mb-12 md:mb-16 fade-in-section">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif text-[#595643] leading-tight mb-4" style={{ fontWeight: 400, lineHeight: '1.3' }}>
                {post.title}
              </h1>
              {post.subtitle ? (
                <p className="text-xl md:text-2xl text-[#595643]/70 font-serif italic mt-6" style={{ fontWeight: 300, lineHeight: '1.6' }}>
                  {post.subtitle}
                </p>
              ) : null}
            </header>

            {/* Main watercolour image - landscape, full width */}
            <figure className="mb-12 md:mb-16 fade-in-section">
              <img
                src={post.heroImage.src}
                alt={post.heroImage.alt}
                className="w-full max-w-sm md:max-w-2xl mx-auto"
                loading="eager"
              />
            </figure>

            {/* Article text */}
            <article className="fade-in-section">
              {renderContent(post.content, post.customQuote)}
            </article>

            {/* Share Section */}
            <div className="my-12 md:my-16 fade-in-section">
              <div className="text-center">
                <p className="text-sm font-sans text-[#595643]/60 uppercase tracking-wider mb-4" style={{ fontSize: '0.85rem', letterSpacing: '0.1em' }}>
                  Share this article
                </p>
                <div className="flex items-center justify-center gap-4">
                  {/* Native share button for mobile */}
                  {typeof navigator !== 'undefined' && navigator.share && (
                    <button
                      onClick={handleShare}
                      className="px-4 py-2 text-sm font-sans text-[#595643] hover:text-[#A98786] transition-colors"
                      style={{ fontSize: '0.9rem' }}
                    >
                      Share
                    </button>
                  )}
                  
                  {/* Email */}
                  <a
                    href={shareLinks.email}
                    className="px-4 py-2 text-sm font-sans text-[#595643] hover:text-[#A98786] transition-colors"
                    style={{ fontSize: '0.9rem' }}
                  >
                    Email
                  </a>
                  
                  {/* WhatsApp */}
                  <a
                    href={shareLinks.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 text-sm font-sans text-[#595643] hover:text-[#A98786] transition-colors"
                    style={{ fontSize: '0.9rem' }}
                  >
                    WhatsApp
                  </a>
                  
                  {/* Facebook */}
                  <a
                    href={shareLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 text-sm font-sans text-[#595643] hover:text-[#A98786] transition-colors"
                    style={{ fontSize: '0.9rem' }}
                  >
                    Facebook
                  </a>
                </div>
              </div>
            </div>

            {/* Post Navigation */}
            <nav className="flex items-center justify-between my-16 md:my-20 fade-in-section">
              {prevPost ? (
                <Link 
                  to={`/blog/${prevPost.slug}`}
                  className="group flex items-center gap-3 text-[#595643] hover:text-[#A98786] transition-colors"
                >
                  <span className="text-2xl">←</span>
                  <div className="text-left">
                    <div className="text-xs font-sans uppercase tracking-wider text-[#595643]/60 mb-1">Previous</div>
                    <div className="text-sm md:text-base font-serif group-hover:text-[#A98786] transition-colors">{prevPost.title}</div>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {nextPost ? (
                <Link 
                  to={`/blog/${nextPost.slug}`}
                  className="group flex items-center gap-3 text-[#595643] hover:text-[#A98786] transition-colors"
                >
                  <div className="text-right">
                    <div className="text-xs font-sans uppercase tracking-wider text-[#595643]/60 mb-1">Next</div>
                    <div className="text-sm md:text-base font-serif group-hover:text-[#A98786] transition-colors">{nextPost.title}</div>
                  </div>
                  <span className="text-2xl">→</span>
                </Link>
              ) : (
                <div />
              )}
            </nav>

            {/* Disclaimer */}
            <div className="mt-16 p-6 md:p-8 border-l-2 border-[#A98786] bg-[#F5F1E8]/40 fade-in-section">
              <p className="text-sm md:text-base text-[#595643]/80 font-serif" style={{ fontWeight: 300, lineHeight: '1.6' }}>
                <span className="font-medium text-[#595643]">Please note:</span> The information shared here is for general educational purposes only and is not a substitute for individual therapy. If you're experiencing distress or would like personalised support, please reach out to discuss how therapy might help.
              </p>
            </div>
          </main>

          <Footer />
        </div>
      </div>
    </>
  );
}