import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ice Fishing Tours | Maricle Fly Fishing Adventures",
  description: "Experience the thrill of ice fishing on British Columbia's frozen lakes. Guided winter adventures in Kamloops, BC.",
};

export default function IceFishingPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-[var(--primary-dark)] text-white min-h-[50vh] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage: "url('/images/bc-wilderness.jpg')",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-4xl sm:text-5xl font-[family-name:var(--font-playfair)] font-bold mb-4">
            Ice Fishing Tours
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            Walk on water and experience the magic of winter fishing in British Columbia
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-[family-name:var(--font-playfair)] font-bold mb-6">
                A Unique Winter Experience
              </h2>
              <p className="text-gray-600 mb-4">
                Have you ever wanted to &quot;walk on water&quot;? Ice fishing offers a completely different perspective on British Columbia&apos;s beautiful lakes. When the temperatures drop and the lakes freeze over, a whole new world of fishing opportunities opens up.
              </p>
              <p className="text-gray-600 mb-4">
                Join Steve for a guided ice fishing adventure on the frozen lakes of the Kamloops region. With decades of experience and intimate knowledge of local waters, Steve knows exactly where to drill through the ice for the best action.
              </p>
              <p className="text-gray-600">
                Whether you&apos;re new to ice fishing or looking to improve your skills, these guided tours offer everything you need for a memorable winter outing.
              </p>
            </div>
            <div className="bg-[var(--muted)] rounded-lg h-80 flex items-center justify-center">
              <p className="text-gray-400 text-center p-8">
                [Add ice fishing photo here]<br />
                <span className="text-sm">/images/ice-fishing-action.jpg</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-[var(--muted)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-[family-name:var(--font-playfair)] font-bold text-center mb-12">
            Why Ice Fish with Us?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-8 shadow-md text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Safety First</h3>
              <p className="text-gray-600">
                With decades of local experience, Steve knows which lakes are safe and when. Your safety is always the top priority.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Prime Locations</h3>
              <p className="text-gray-600">
                Access to the best ice fishing spots in the Kamloops region, chosen for optimal fishing conditions.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Learn New Skills</h3>
              <p className="text-gray-600">
                Perfect for beginners! Learn ice fishing techniques, gear usage, and fish behavior in winter conditions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-[family-name:var(--font-playfair)] font-bold text-center mb-12">
              What to Expect
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-[var(--primary)] rounded-full flex items-center justify-center text-white flex-shrink-0 mt-1">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Meet & Greet</h3>
                  <p className="text-gray-600">
                    Meet Steve at a convenient location and travel together to the day&apos;s fishing spot.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-[var(--primary)] rounded-full flex items-center justify-center text-white flex-shrink-0 mt-1">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Setup & Safety Briefing</h3>
                  <p className="text-gray-600">
                    Learn about ice safety, get outfitted with gear, and watch as Steve drills holes in the optimal locations.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-[var(--primary)] rounded-full flex items-center justify-center text-white flex-shrink-0 mt-1">
                  3
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Fish & Learn</h3>
                  <p className="text-gray-600">
                    Drop your line, learn jigging techniques, and experience the thrill of a bite through the ice!
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-[var(--primary)] rounded-full flex items-center justify-center text-white flex-shrink-0 mt-1">
                  4
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Memories Made</h3>
                  <p className="text-gray-600">
                    Take photos, enjoy the winter scenery, and head home with stories to tell.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What to Bring */}
      <section className="py-20 bg-[var(--muted)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-[family-name:var(--font-playfair)] font-bold text-center mb-12">
            What to Bring
          </h2>
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-lg p-8 shadow-md">
              <ul className="space-y-4">
                {[
                  "Valid BC Freshwater Fishing Licence",
                  "Warm, layered clothing (it's cold on the ice!)",
                  "Insulated, waterproof boots",
                  "Warm hat and gloves (bring extras)",
                  "Sunglasses (snow glare can be intense)",
                  "Sunscreen (yes, even in winter!)",
                  "Hot beverages in a thermos",
                  "Snacks to keep your energy up",
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-[family-name:var(--font-playfair)] font-bold mb-4">
            Ready to Walk on Water?
          </h2>
          <p className="text-xl mb-8">
            Contact Steve to check ice conditions and book your winter adventure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:250-318-7180"
              className="inline-flex items-center justify-center gap-2 bg-white text-blue-600 px-8 py-3 rounded-md font-semibold hover:bg-blue-50 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              (250) 318-7180
            </a>
            <Link
              href="/rates"
              className="inline-block border-2 border-white px-8 py-3 rounded-md font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              View Rates
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
