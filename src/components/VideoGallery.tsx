"use client";

import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

export interface Video {
  id: string;
  title: string;
  description?: string;
  // For YouTube/Vimeo embeds
  embedUrl?: string;
  // For local/uploaded videos
  videoUrl?: string;
  // Thumbnail image
  thumbnail?: string;
  // Video type
  type: "youtube" | "vimeo" | "local";
}

interface VideoGalleryProps {
  videos: Video[];
  title?: string;
}

export default function VideoGallery({ videos, title }: VideoGalleryProps) {
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);

  const getEmbedUrl = (video: Video) => {
    if (video.embedUrl) return video.embedUrl;
    return "";
  };

  return (
    <>
      {title && (
        <ScrollReveal>
          <h2 className="text-3xl font-[family-name:var(--font-playfair)] font-bold text-center mb-12">
            {title}
          </h2>
        </ScrollReveal>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((video, index) => (
          <ScrollReveal key={video.id} delay={index * 100}>
            <div
              className="group cursor-pointer"
              onClick={() => setActiveVideo(video)}
            >
              <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all relative">
                {/* Thumbnail */}
                {video.thumbnail ? (
                  <div
                    className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-300"
                    style={{ backgroundImage: `url('${video.thumbnail}')` }}
                  />
                ) : (
                  <div className="w-full h-full bg-[var(--primary-dark)] flex items-center justify-center">
                    <span className="text-white text-opacity-50">Video</span>
                  </div>
                )}

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors">
                  <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                    <svg
                      className="w-8 h-8 text-[var(--primary)] ml-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Video Info */}
              <div className="mt-3">
                <h3 className="font-semibold text-gray-900 group-hover:text-[var(--primary)] transition-colors">
                  {video.title}
                </h3>
                {video.description && (
                  <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                    {video.description}
                  </p>
                )}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Video Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-black rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
              onClick={() => setActiveVideo(null)}
            >
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* Video Player */}
            <div className="aspect-video">
              {activeVideo.type === "local" && activeVideo.videoUrl ? (
                <video
                  src={activeVideo.videoUrl}
                  controls
                  autoPlay
                  className="w-full h-full"
                />
              ) : (
                <iframe
                  src={getEmbedUrl(activeVideo)}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>

            {/* Video Title */}
            <div className="p-4 bg-gray-900">
              <h3 className="text-white font-semibold">{activeVideo.title}</h3>
              {activeVideo.description && (
                <p className="text-gray-400 text-sm mt-1">
                  {activeVideo.description}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
