"use client";

import { useState, useEffect, useRef, useCallback } from "react";

export interface MediaItem {
  id: string;
  type: "image" | "video";
  src: string; // Image URL or video embed URL
  videoType?: "youtube" | "vimeo" | "local";
  title?: string;
  description?: string;
}

interface MediaCarouselProps {
  items: MediaItem[];
  autoplayInterval?: number; // milliseconds
  showThumbnails?: boolean;
}

export default function MediaCarousel({
  items,
  autoplayInterval = 5000,
  showThumbnails = true,
}: MediaCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const currentItem = items[currentIndex];

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
    setIsVideoPlaying(false);
  }, [items.length]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
    setIsVideoPlaying(false);
  }, [items.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsVideoPlaying(false);
  };

  // Autoplay logic
  useEffect(() => {
    if (isPlaying && !isVideoPlaying && items.length > 1) {
      timerRef.current = setInterval(goToNext, autoplayInterval);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isPlaying, isVideoPlaying, autoplayInterval, goToNext, items.length]);

  // Pause autoplay when video starts
  const handleVideoPlay = () => {
    setIsVideoPlaying(true);
  };

  // Get YouTube thumbnail
  const getYouTubeThumbnail = (embedUrl: string) => {
    const videoId = embedUrl.split("/embed/")[1]?.split("?")[0];
    return videoId ? `https://img.youtube.com/vi/${videoId}/mqdefault.jpg` : "";
  };

  // Get thumbnail for item
  const getThumbnail = (item: MediaItem) => {
    if (item.type === "image") return item.src;
    if (item.videoType === "youtube") return getYouTubeThumbnail(item.src);
    return "/images/video-placeholder.jpg";
  };

  return (
    <div className="relative">
      {/* Main Carousel */}
      <div className="relative aspect-video bg-black rounded-xl overflow-hidden shadow-2xl">
        {/* Slides */}
        {items.map((item, index) => (
          <div
            key={item.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            {item.type === "image" ? (
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url('${item.src}')` }}
              />
            ) : (
              <div className="w-full h-full">
                {item.videoType === "local" ? (
                  <video
                    src={item.src}
                    className="w-full h-full object-cover"
                    controls
                    onPlay={handleVideoPlay}
                    onPause={() => setIsVideoPlaying(false)}
                    onEnded={() => {
                      setIsVideoPlaying(false);
                      goToNext();
                    }}
                  />
                ) : (
                  <iframe
                    src={`${item.src}${item.src.includes("?") ? "&" : "?"}autoplay=${
                      index === currentIndex && isVideoPlaying ? "1" : "0"
                    }&enablejsapi=1`}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    onLoad={() => {
                      if (index === currentIndex) {
                        // Video iframe loaded
                      }
                    }}
                  />
                )}
              </div>
            )}

            {/* Overlay with title/description */}
            {(item.title || item.description) && item.type === "image" && (
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-16">
                {item.title && (
                  <h3 className="text-white text-xl font-semibold mb-1">
                    {item.title}
                  </h3>
                )}
                {item.description && (
                  <p className="text-white/80 text-sm">{item.description}</p>
                )}
              </div>
            )}
          </div>
        ))}

        {/* Play button overlay for videos */}
        {currentItem.type === "video" && !isVideoPlaying && (
          <button
            className="absolute inset-0 z-20 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-colors group"
            onClick={() => setIsVideoPlaying(true)}
          >
            <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
              <svg
                className="w-10 h-10 text-[var(--primary)] ml-1"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </button>
        )}

        {/* Navigation Arrows */}
        {items.length > 1 && (
          <>
            <button
              onClick={goToPrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full flex items-center justify-center transition-all group"
              aria-label="Previous slide"
            >
              <svg
                className="w-6 h-6 text-white group-hover:scale-110 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full flex items-center justify-center transition-all group"
              aria-label="Next slide"
            >
              <svg
                className="w-6 h-6 text-white group-hover:scale-110 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </>
        )}

        {/* Play/Pause Button */}
        {items.length > 1 && (
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="absolute bottom-4 right-4 z-30 w-10 h-10 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full flex items-center justify-center transition-all"
            aria-label={isPlaying ? "Pause autoplay" : "Start autoplay"}
          >
            {isPlaying ? (
              <svg
                className="w-5 h-5 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
              </svg>
            ) : (
              <svg
                className="w-5 h-5 text-white ml-0.5"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
        )}

        {/* Slide Counter */}
        <div className="absolute bottom-4 left-4 z-30 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="text-white text-sm">
            {currentIndex + 1} / {items.length}
          </span>
        </div>
      </div>

      {/* Dot Indicators */}
      {items.length > 1 && (
        <div className="flex justify-center gap-2 mt-4">
          {items.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex
                  ? "bg-[var(--primary)] w-6"
                  : "bg-gray-300 hover:bg-gray-400"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Thumbnails */}
      {showThumbnails && items.length > 1 && (
        <div className="mt-6 grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
          {items.map((item, index) => (
            <button
              key={item.id}
              onClick={() => goToSlide(index)}
              className={`relative aspect-video rounded-lg overflow-hidden transition-all ${
                index === currentIndex
                  ? "ring-2 ring-[var(--primary)] ring-offset-2"
                  : "opacity-60 hover:opacity-100"
              }`}
            >
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url('${getThumbnail(item)}')` }}
              />
              {item.type === "video" && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <svg
                    className="w-4 h-4 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              )}
            </button>
          ))}
        </div>
      )}

      {/* Title and Description below carousel */}
      {currentItem.title && (
        <div className="mt-6 text-center">
          <h3 className="text-xl font-semibold text-gray-900">
            {currentItem.title}
          </h3>
          {currentItem.description && (
            <p className="text-gray-600 mt-1">{currentItem.description}</p>
          )}
        </div>
      )}
    </div>
  );
}
