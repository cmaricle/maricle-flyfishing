import { Metadata } from "next";
import VideoGallery, { Video } from "@/components/VideoGallery";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Media | Maricle Fly Fishing Adventures",
  description: "Press coverage, videos, and media resources about Maricle Fly Fishing Adventures.",
};

// Add your videos here
// For YouTube: use embedUrl like "https://www.youtube.com/embed/VIDEO_ID"
// For Vimeo: use embedUrl like "https://player.vimeo.com/video/VIDEO_ID"
// For local videos: use videoUrl like "/videos/my-video.mp4"
const videos: Video[] = [
  {
    id: "1",
    title: "Fly Fishing in BC",
    description: "Experience the beauty of fly fishing in British Columbia's pristine lakes.",
    thumbnail: "/images/pristine-lakes.jpg",
    // Replace with actual YouTube embed URL:
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    type: "youtube",
  },
  {
    id: "2",
    title: "A Day on the Water",
    description: "Join Steve for a typical day of guided fly fishing.",
    thumbnail: "/images/bc-wilderness.jpg",
    // Replace with actual YouTube embed URL:
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    type: "youtube",
  },
  {
    id: "3",
    title: "Ice Fishing Adventures",
    description: "Winter fishing on frozen BC lakes.",
    thumbnail: "/images/hero-lake.jpg",
    // Replace with actual YouTube embed URL:
    embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    type: "youtube",
  },
];

export default function MediaPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-[var(--primary-dark)] text-white py-20 pt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h1 className="text-4xl sm:text-5xl font-[family-name:var(--font-playfair)] font-bold mb-4">
              Media
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="text-xl max-w-2xl mx-auto">
              Videos, press coverage, and resources
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Videos Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <VideoGallery videos={videos} title="Videos" />

          {/* How to add videos */}
          <ScrollReveal>
            <div className="mt-16 max-w-2xl mx-auto bg-[var(--muted)] rounded-lg p-6">
              <h3 className="font-semibold mb-4">How to Add Your Own Videos</h3>
              <div className="text-gray-600 text-sm space-y-3">
                <p>Edit the <code className="bg-gray-200 px-1 rounded">videos</code> array in <code className="bg-gray-200 px-1 rounded">src/app/media/page.tsx</code>:</p>
                <ul className="list-disc list-inside space-y-2 ml-2">
                  <li><strong>YouTube:</strong> Set <code className="bg-gray-200 px-1 rounded">type: &quot;youtube&quot;</code> and <code className="bg-gray-200 px-1 rounded">embedUrl</code> to <code className="bg-gray-200 px-1 rounded">https://www.youtube.com/embed/VIDEO_ID</code></li>
                  <li><strong>Vimeo:</strong> Set <code className="bg-gray-200 px-1 rounded">type: &quot;vimeo&quot;</code> and <code className="bg-gray-200 px-1 rounded">embedUrl</code> to <code className="bg-gray-200 px-1 rounded">https://player.vimeo.com/video/VIDEO_ID</code></li>
                  <li><strong>Local:</strong> Set <code className="bg-gray-200 px-1 rounded">type: &quot;local&quot;</code> and <code className="bg-gray-200 px-1 rounded">videoUrl</code> to <code className="bg-gray-200 px-1 rounded">/videos/your-video.mp4</code></li>
                </ul>
                <p>Add thumbnails to <code className="bg-gray-200 px-1 rounded">/public/images/</code> folder.</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Social Media Links */}
      <section className="py-20 bg-[var(--muted)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-3xl font-[family-name:var(--font-playfair)] font-bold text-center mb-12">
              Follow Our Adventures
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            <ScrollReveal delay={0}>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center p-6 bg-white rounded-lg hover:bg-blue-50 hover:scale-105 transition-all shadow-sm hover:shadow-md group"
              >
                <svg className="w-12 h-12 text-blue-600 mb-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.77,7.46H14.5v-1.9c0-.9.6-1.1,1-1.1h3V.5h-4.33C10.24.5,9.5,3.44,9.5,5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4Z" />
                </svg>
                <span className="font-semibold text-gray-700 group-hover:text-blue-600">Facebook</span>
              </a>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center p-6 bg-white rounded-lg hover:bg-pink-50 hover:scale-105 transition-all shadow-sm hover:shadow-md group"
              >
                <svg className="w-12 h-12 text-pink-600 mb-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12,2.16c3.2,0,3.58,0,4.85.07,3.25.15,4.77,1.69,4.92,4.92.06,1.27.07,1.65.07,4.85s0,3.58-.07,4.85c-.15,3.23-1.66,4.77-4.92,4.92-1.27.06-1.65.07-4.85.07s-3.58,0-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.65-.07-4.85s0-3.58.07-4.85C2.38,3.92,3.9,2.38,7.15,2.23,8.42,2.18,8.8,2.16,12,2.16ZM12,0C8.74,0,8.33,0,7.05.07c-4.27.2-6.78,2.71-7,7C0,8.33,0,8.74,0,12s0,3.67.07,4.95c.2,4.27,2.71,6.78,7,7C8.33,24,8.74,24,12,24s3.67,0,4.95-.07c4.27-.2,6.78-2.71,7-7C24,15.67,24,15.26,24,12s0-3.67-.07-4.95c-.2-4.27-2.71-6.78-7-7C15.67,0,15.26,0,12,0Zm0,5.84A6.16,6.16,0,1,0,18.16,12,6.16,6.16,0,0,0,12,5.84ZM12,16a4,4,0,1,1,4-4A4,4,0,0,1,12,16ZM18.41,4.15a1.44,1.44,0,1,0,1.44,1.44A1.44,1.44,0,0,0,18.41,4.15Z" />
                </svg>
                <span className="font-semibold text-gray-700 group-hover:text-pink-600">Instagram</span>
              </a>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center p-6 bg-white rounded-lg hover:bg-blue-50 hover:scale-105 transition-all shadow-sm hover:shadow-md group"
              >
                <svg className="w-12 h-12 text-blue-700 mb-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.45,20.45H16.89V14.88c0-1.33,0-3-1.85-3s-2.13,1.45-2.13,2.94v5.66H9.36V9h3.41v1.56h.05a3.74,3.74,0,0,1,3.37-1.85c3.6,0,4.27,2.37,4.27,5.46v6.31ZM5.34,7.43A2.07,2.07,0,1,1,7.41,5.36,2.07,2.07,0,0,1,5.34,7.43Zm1.78,13H3.56V9H7.12ZM22.22,0H1.77A1.75,1.75,0,0,0,0,1.73V22.27A1.75,1.75,0,0,0,1.77,24H22.22A1.76,1.76,0,0,0,24,22.27V1.73A1.76,1.76,0,0,0,22.22,0Z" />
                </svg>
                <span className="font-semibold text-gray-700 group-hover:text-blue-700">LinkedIn</span>
              </a>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center p-6 bg-white rounded-lg hover:bg-gray-100 hover:scale-105 transition-all shadow-sm hover:shadow-md group"
              >
                <svg className="w-12 h-12 text-gray-800 mb-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                <span className="font-semibold text-gray-700 group-hover:text-gray-800">X (Twitter)</span>
              </a>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Press & Mentions */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-3xl font-[family-name:var(--font-playfair)] font-bold text-center mb-12">
              Press & Mentions
            </h2>
          </ScrollReveal>

          <div className="max-w-3xl mx-auto space-y-6">
            <ScrollReveal>
              <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <p className="text-sm text-[var(--primary)] font-medium mb-2">Coming Soon</p>
                <h3 className="text-xl font-semibold mb-2">Press Coverage</h3>
                <p className="text-gray-600">
                  This section will showcase press coverage, blog features, and media mentions of Maricle Fly Fishing Adventures. Check back for updates!
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Contact for Media */}
      <section className="py-20 bg-[var(--primary)] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl font-[family-name:var(--font-playfair)] font-bold mb-4">
              Media Inquiries
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="text-xl mb-8">
              Interested in featuring Maricle Fly Fishing Adventures? Get in touch!
            </p>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <a
              href="mailto:maricleflyfishing@gmail.com"
              className="inline-flex items-center justify-center gap-2 bg-white text-[var(--primary)] px-8 py-3 rounded-md font-semibold hover:bg-[var(--accent)] hover:scale-105 transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              maricleflyfishing@gmail.com
            </a>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
