import { useEffect, useState } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

interface Quote {
  text: string;
  author: string;
}

interface QuoteCarouselProps {
  quotes: Quote[];
  className?: string;
}

const QuoteCarousel = ({ quotes, className = "" }: QuoteCarouselProps) => {
  const [api, setApi] = useState<any>();

  return (
    <div className={`relative ${className}`}>
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 7000,
          }),
        ]}
        setApi={setApi}
        className="w-full"
      >
        <CarouselContent>
          {quotes.map((quote, index) => (
            <CarouselItem key={index}>
              <div className="flex items-center justify-center min-h-[120px] px-4 py-6 animate-fade-in">
                <div className="text-center max-w-4xl mx-auto">
                  <blockquote className="text-xl md:text-2xl font-serif italic mb-4 leading-relaxed">
                    "{quote.text}"
                  </blockquote>
                  <cite className="text-sm md:text-base font-body not-italic">
                    — {quote.author}
                  </cite>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-2 md:left-4" />
        <CarouselNext className="right-2 md:right-4" />
      </Carousel>
    </div>
  );
};

export default QuoteCarousel;