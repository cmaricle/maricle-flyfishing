import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Steve Maricle | Maricle Fly Fishing Adventures",
  description: "Learn about Steve Maricle's 33+ years of experience with BC Fish & Wildlife and his expertise in small lake fly fishing.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-[var(--primary-dark)] text-white py-20 pt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-[family-name:var(--font-playfair)] font-bold mb-4">
            About Steve Maricle
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            33 years with BC Fish & Wildlife, a lifetime of passion for fly fishing
          </p>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div
              className="rounded-lg h-96 bg-cover bg-center shadow-lg sticky top-24"
              style={{ backgroundImage: "url('/images/steve.jpg')" }}
            />
            <div>
              <h2 className="text-3xl font-[family-name:var(--font-playfair)] font-bold mb-6">
                A Career Dedicated to Fisheries
              </h2>
              <div className="prose prose-lg text-gray-600 space-y-4">
                <p>
                  Steve Maricle is a fly fishing guide based in Kamloops, British Columbia, with a distinguished 33-year career in fisheries management. He worked extensively with the Provincial Fish & Wildlife Branch, focusing on the Thompson River valley region.
                </p>
                <p>
                  His career began in 1984 with Thompson steelhead management across three major watersheds: the Nicola, Deadman, and Bonaparte. Over the following 15 years, Steve addressed critical steelhead harvest issues and commercial interception challenges along the west coast and lower Fraser River.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 bg-[var(--muted)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-[family-name:var(--font-playfair)] font-bold text-center mb-12">
            Professional Achievements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg p-8 shadow-md">
              <div className="w-12 h-12 bg-[var(--primary)] rounded-full flex items-center justify-center text-white mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">First in North America</h3>
              <p className="text-gray-600">
                Installed the first two permanent electronic fish counting stations in North America, eliminating the need for manual fish handling and revolutionizing fish population monitoring.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <div className="w-12 h-12 bg-[var(--primary)] rounded-full flex items-center justify-center text-white mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Research Innovation</h3>
              <p className="text-gray-600">
                Developed Nicola steelhead escapement estimates using cutting-edge radio telemetry and spaghetti tagging methods, contributing valuable data to conservation efforts.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <div className="w-12 h-12 bg-[var(--primary)] rounded-full flex items-center justify-center text-white mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Conservation Leadership</h3>
              <p className="text-gray-600">
                Successfully eradicated invasive species from 12 headwater lakes, protecting native fish populations and restoring ecological balance to critical habitats.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <div className="w-12 h-12 bg-[var(--primary)] rounded-full flex items-center justify-center text-white mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Water Conservation</h3>
              <p className="text-gray-600">
                Oversaw major water conservation projects on multiple lakes including Tunkwa, Peter Hope, Edith, Jacko, Duffy, McConnell, and Dairy lakes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Career Timeline */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-[family-name:var(--font-playfair)] font-bold text-center mb-12">
            Career Timeline
          </h2>
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 bg-[var(--primary)] rounded-full"></div>
                <div className="w-0.5 h-full bg-[var(--primary)] opacity-30"></div>
              </div>
              <div className="pb-8">
                <p className="text-sm text-[var(--primary)] font-semibold">1984</p>
                <h3 className="text-lg font-semibold">Career Begins</h3>
                <p className="text-gray-600">Started with Thompson steelhead management across Nicola, Deadman, and Bonaparte watersheds.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 bg-[var(--primary)] rounded-full"></div>
                <div className="w-0.5 h-full bg-[var(--primary)] opacity-30"></div>
              </div>
              <div className="pb-8">
                <p className="text-sm text-[var(--primary)] font-semibold">1984-1999</p>
                <h3 className="text-lg font-semibold">Steelhead Conservation</h3>
                <p className="text-gray-600">15 years addressing steelhead harvest issues and commercial interception along the west coast and lower Fraser River.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 bg-[var(--primary)] rounded-full"></div>
                <div className="w-0.5 h-full bg-[var(--primary)] opacity-30"></div>
              </div>
              <div className="pb-8">
                <p className="text-sm text-[var(--primary)] font-semibold">2003</p>
                <h3 className="text-lg font-semibold">Small Lakes Biologist</h3>
                <p className="text-gray-600">Transitioned to Small Lakes Biologist role, focusing on small lake ecology and trout populations.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 bg-[var(--primary)] rounded-full"></div>
                <div className="w-0.5 h-full bg-[var(--primary)] opacity-30"></div>
              </div>
              <div className="pb-8">
                <p className="text-sm text-[var(--primary)] font-semibold">2007</p>
                <h3 className="text-lg font-semibold">Senior Biologist</h3>
                <p className="text-gray-600">Promoted to Senior Biologist, leading conservation and research initiatives.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 bg-[var(--primary)] rounded-full"></div>
              </div>
              <div>
                <p className="text-sm text-[var(--primary)] font-semibold">Present</p>
                <h3 className="text-lg font-semibold">Fly Fishing Guide</h3>
                <p className="text-gray-600">Now operates a fly fishing guide service using a 17-foot G3 pram, sharing his expertise with anglers.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[var(--primary)] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-[family-name:var(--font-playfair)] font-bold mb-4">
            Ready to Fish with Steve?
          </h2>
          <p className="text-xl mb-8">
            Book your guided fly fishing adventure today and benefit from over 50 years of expertise.
          </p>
          <Link
            href="/rates"
            className="inline-block bg-white text-[var(--primary)] px-8 py-3 rounded-md font-semibold hover:bg-[var(--accent)] transition-colors"
          >
            View Rates & Book
          </Link>
        </div>
      </section>
    </>
  );
}
