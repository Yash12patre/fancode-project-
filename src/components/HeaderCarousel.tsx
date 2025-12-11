import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import { YouTubeDataService } from '@/services/YouTubeDataService';
import { CarouselSlide, Video } from '@/types/video';
import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';

interface HeaderCarouselProps {
  onVideoPlay?: (video: Video) => void;
}

export const HeaderCarousel = ({ onVideoPlay }: HeaderCarouselProps) => {
  const [slides] = useState<CarouselSlide[]>(YouTubeDataService.getCarouselSlides());
  const [api, setApi] = useState<CarouselApi>();
  const navigate = useNavigate();

  // Auto-play carousel
  useEffect(() => {
    if (!api) return;

    const interval = setInterval(() => {
      api.scrollNext();
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [api]);

  const handleSlideClick = (slide: CarouselSlide) => {
    // If onVideoPlay is provided, use it; otherwise navigate to video player page
    if (onVideoPlay) {
      const video: Video = {
        id: slide.id,
        title: slide.title,
        thumbnail: slide.thumbnail,
        youtubeId: slide.youtubeId,
        category: slide.category,
      };
      onVideoPlay(video);
    } else {
      navigate(`/category/${slide.category.toLowerCase()}/${slide.youtubeId}`);
    }
  };

  return (
    <div className="w-full mb-8">
      <Carousel
        setApi={setApi}
        opts={{
          align: 'start',
          loop: true,
          duration: 20,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-0">
          {slides.map((slide, index) => (
            <CarouselItem key={slide.id} className="pl-0">
              <div
                className="relative aspect-video md:aspect-[21/9] rounded-lg overflow-hidden cursor-pointer group"
                onClick={() => handleSlideClick(slide)}
              >
                <img
                  src={slide.thumbnail}
                  alt={slide.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                
                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-12 text-white">
                  <div className="max-w-3xl">
                    <h2 className="text-2xl md:text-4xl font-bold mb-3 line-clamp-2">
                      {slide.title}
                    </h2>
                    <div className="flex items-center gap-4">
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSlideClick(slide);
                        }}
                        className="bg-primary hover:bg-primary/90"
                        size="lg"
                      >
                        <Play className="w-5 h-5 mr-2" />
                        Watch Now
                      </Button>
                      <span className="text-sm opacity-80 capitalize">
                        {slide.category}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Play Icon Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-black/50 rounded-full p-6">
                    <Play className="w-16 h-16 text-white fill-white" />
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4" />
        <CarouselNext className="right-4" />
      </Carousel>
    </div>
  );
};

