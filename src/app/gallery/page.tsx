import { Metadata } from "next";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Photo Gallery | Maricle Fly Fishing Adventures",
  description: "Browse photos from our fly fishing and ice fishing adventures in British Columbia's beautiful lakes.",
};

const galleryImages = [
  { id: 1, src: "/images/gallery/catch-1.jpg", alt: "Pristine BC lake fishing", category: "scenery" },
  { id: 2, src: "/images/gallery/scenery-1.jpg", alt: "Thompson River valley", category: "scenery" },
  { id: 3, src: "/images/gallery/action-1.jpg", alt: "Fly fishing action", category: "action" },
  { id: 4, src: "/images/gallery/catch-2.jpg", alt: "Trophy catch", category: "catches" },
  { id: 5, src: "/images/gallery/action-2.jpg", alt: "Angler on the water", category: "action" },
  { id: 6, src: "/images/hero-lake.jpg", alt: "Beautiful BC lake at sunset", category: "scenery" },
  { id: 7, src: "/images/steve.jpg", alt: "Guide Steve Maricle", category: "action" },
];

export default function GalleryPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-[var(--primary-dark)] text-white py-20 pt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h1 className="text-4xl sm:text-5xl font-[family-name:var(--font-playfair)] font-bold mb-4">
              Photo Gallery
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="text-xl max-w-2xl mx-auto">
              Cast your eyes on memories from our fishing adventures
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <ScrollReveal key={image.id} delay={index * 100}>
                <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer group">
                  <div
                    className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                    style={{ backgroundImage: `url('${image.src}')` }}
                    title={image.alt}
                  />
                </div>
                <p className="mt-2 text-sm text-gray-600 text-center">{image.alt}</p>
              </ScrollReveal>
            ))}
          </div>

          {/* Add more photos notice */}
          <ScrollReveal>
            <div className="mt-16 text-center">
              <p className="text-gray-500">
                Add more photos to <code className="bg-gray-100 px-2 py-1 rounded">/public/images/gallery/</code> and update the <code className="bg-gray-100 px-2 py-1 rounded">galleryImages</code> array in this file.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
