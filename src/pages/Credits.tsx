import { Helmet } from "react-helmet";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Credits = () => {
  return (
    <div className="min-h-screen bg-white font-body">
      <Helmet>
        <title>Image Credits | Still Heart</title>
        <meta name="description" content="Photography credits for images used on Still Heart Psychology website." />
      </Helmet>

      <Navigation />

      <div className="pt-32 pb-20 md:pt-40 md:pb-32">
        <div className="container mx-auto px-6 md:px-12 max-w-4xl">
          
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-amalfi text-[#A98786] mb-6 leading-[1.4]">
              Image Credits
            </h1>
            <p className="text-base md:text-lg text-[#595643] leading-relaxed">
              Much gratitude to the following photographers for their beautiful work.
            </p>
          </div>

          {/* Credits by page */}
          <div className="space-y-12">
            
            {/* Homepage */}
            <div>
              <h2 className="text-2xl font-serif text-[#A98786] mb-6 pb-2 border-b border-[#A98786]/20">
                Homepage
              </h2>
              <div className="space-y-4 text-[#595643]">
                <div>
                  <span className="font-medium text-[#A98786]">Hero Banner:</span>{' '}
                  Photo by{' '}
                  <a 
                    href="https://www.pexels.com/photo/wooden-boat-floating-on-the-river-during-sunset-12378999/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="underline hover:text-[#A98786] transition-colors"
                  >
                    Mikhail Nilov
                  </a>
                  {' '}on Pexels
                </div>
                <div>
                  <span className="font-medium text-[#A98786]">Individual Therapy:</span>{' '}
                  Photo by{' '}
                  <a 
                    href="https://www.pexels.com/photo/graceful-young-woman-swimming-in-rippling-sea-at-sundown-6770410/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="underline hover:text-[#A98786] transition-colors"
                  >
                    Kamaji Ogino
                  </a>
                  {' '}on Pexels
                </div>
                <div>
                  <span className="font-medium text-[#A98786]">Relationship Support:</span>{' '}
                  Photo by{' '}
                  <a 
                    href="https://www.pexels.com/photo/man-wearing-white-shirt-kissing-woman-in-her-nose-888894/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="underline hover:text-[#A98786] transition-colors"
                  >
                    Jasmine Wallace Carter
                  </a>
                  {' '}on Pexels
                </div>
                <div>
                  <span className="font-medium text-[#A98786]">Spiritual Integration:</span>{' '}
                  Photo by{' '}
                  <a 
                    href="https://unsplash.com/photos/white-lotus-flower-in-bloom-during-daytime-1YODHOIj46Q" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="underline hover:text-[#A98786] transition-colors"
                  >
                    Hans Veth
                  </a>
                  {' '}on Unsplash
                </div>
              </div>
            </div>

            {/* Offerings Page */}
            <div>
              <h2 className="text-2xl font-serif text-[#A98786] mb-6 pb-2 border-b border-[#A98786]/20">
                Offerings
              </h2>
              <div className="space-y-4 text-[#595643]">
                <div>
                  <span className="font-medium text-[#A98786]">Individual Therapy:</span>{' '}
                  Photo by{' '}
                  <a 
                    href="https://www.pexels.com/photo/unrecognizable-woman-with-dog-running-on-picturesque-beach-in-twilight-5326902/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="underline hover:text-[#A98786] transition-colors"
                  >
                    Quang Nguyen Vinh
                  </a>
                  {' '}on Pexels
                </div>
                <div>
                  <span className="font-medium text-[#A98786]">Spiritual Integration:</span>{' '}
                  Photo by{' '}
                  <a 
                    href="https://www.pexels.com/photo/dreamy-woman-standing-on-lush-field-at-sunset-6596900/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="underline hover:text-[#A98786] transition-colors"
                  >
                    Anete Lusina
                  </a>
                  {' '}on Pexels
                </div>
                <div>
                  <span className="font-medium text-[#A98786]">Relationship Support:</span>{' '}
                  Photo by{' '}
                  <a 
                    href="https://unsplash.com/photos/two-person-holding-hands-7TIUb6CpG_w" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="underline hover:text-[#A98786] transition-colors"
                  >
                    Akshar Dave
                  </a>
                  {' '}on Unsplash
                </div>
                <div>
                  <span className="font-medium text-[#A98786]">Quote background:</span>{' '}
                  Photo by{' '}
                  <a 
                    href="https://www.pexels.com/photo/crop-barefooted-person-walking-on-sandy-beach-3884710/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="underline hover:text-[#A98786] transition-colors"
                  >
                    Laker
                  </a>
                  {' '}on Pexels
                </div>
              </div>
            </div>

            {/* About Page */}
            <div>
              <h2 className="text-2xl font-serif text-[#A98786] mb-6 pb-2 border-b border-[#A98786]/20">
                About
              </h2>
              <div className="space-y-4 text-[#595643]">
                <div>
                  <span className="font-medium text-[#A98786]">Hero Banner:</span>{' '}
                  Photo by{' '}
                  <a 
                    href="https://unsplash.com/photos/two-brown-donkeys-near-trees-ILOFQMEuUrQ" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="underline hover:text-[#A98786] transition-colors"
                  >
                    Raimond Klavins
                  </a>
                  {' '}on Unsplash
                </div>
              </div>
            </div>

            {/* Contact Page */}
            <div>
              <h2 className="text-2xl font-serif text-[#A98786] mb-6 pb-2 border-b border-[#A98786]/20">
                Contact
              </h2>
              <div className="space-y-4 text-[#595643]">
                <div>
                  <span className="font-medium text-[#A98786]">Hero Banner:</span>{' '}
                  Photo by{' '}
                  <a 
                    href="https://unsplash.com/photos/2-gray-elephant-on-brown-grass-field-during-daytime-_r7_ktKLR0w" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="underline hover:text-[#A98786] transition-colors"
                  >
                    sutirta budiman
                  </a>
                  {' '}on Unsplash
                </div>
              </div>
            </div>

          </div>

          {/* Note about AI images */}
          <div className="mt-16 pt-8 border-t border-[#A98786]/20">
            <p className="text-sm text-[#8C8779] text-center italic">
              Logo and other images belong to Still Heart Psychology.
            </p>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Credits;