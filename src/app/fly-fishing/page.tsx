import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Fly Fishing Tours | Maricle Fly Fishing Adventures",
  description: "Experience world-class fly fishing in British Columbia's pristine small lakes. Guided tours with 50+ years of expertise.",
};

export default function FlyFishingPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-[var(--primary-dark)] text-white min-h-[50vh] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage: "url('/images/experience-1.jpg')",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-4xl sm:text-5xl font-[family-name:var(--font-playfair)] font-bold mb-4">
            Fly Fishing Adventures
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            Spend a day fly fishing some of the most pristine and productive small lakes in British Columbia
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-[family-name:var(--font-playfair)] font-bold mb-6">
                Pristine & Productive Lakes
              </h2>
              <p className="text-gray-600 mb-4">
                British Columbia&apos;s Thompson River valley is home to some of the finest small lake fly fishing in the world. With over 50 years of combined expertise in small lake ecology and salmonid behavior, your guide Steve Maricle knows exactly where the fish are and how to catch them.
              </p>
              <p className="text-gray-600 mb-4">
                Each trip is tailored to your skill level, whether you&apos;re a beginner looking to learn the art of fly fishing or an experienced angler seeking trophy trout.
              </p>
              <p className="text-gray-600">
                Fish from a comfortable 17-foot G3 pram, equipped with everything you need for a successful day on the water.
              </p>
            </div>
            <div
              className="rounded-lg h-80 bg-cover bg-center shadow-lg"
              style={{ backgroundImage: "url('/images/experience-2.jpg')" }}
            />
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-20 bg-[var(--muted)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-[family-name:var(--font-playfair)] font-bold text-center mb-12">
            What to Expect
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-8 shadow-md text-center">
              <div className="w-16 h-16 bg-[var(--primary)] rounded-full flex items-center justify-center text-white mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Full or Half Day</h3>
              <p className="text-gray-600">
                Choose between a full day adventure with lunch included, or a half day trip perfect for those with limited time.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md text-center">
              <div className="w-16 h-16 bg-[var(--primary)] rounded-full flex items-center justify-center text-white mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Expert Guidance</h3>
              <p className="text-gray-600">
                Benefit from Steve&apos;s 33 years of professional fisheries experience and intimate knowledge of local waters.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md text-center">
              <div className="w-16 h-16 bg-[var(--primary)] rounded-full flex items-center justify-center text-white mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Quality Equipment</h3>
              <p className="text-gray-600">
                Fish from a well-maintained 17-foot G3 pram with all the gear needed for a successful trip.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Target Species */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-[family-name:var(--font-playfair)] font-bold text-center mb-12">
            Target Species
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="flex items-start gap-4 p-6 bg-[var(--muted)] rounded-lg">
              <span className="text-4xl">🐟</span>
              <div>
                <h3 className="text-xl font-semibold mb-2">Rainbow Trout</h3>
                <p className="text-gray-600">
                  The primary target species in BC&apos;s small lakes, known for their fighting spirit and beautiful coloration.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-[var(--muted)] rounded-lg">
              <span className="text-4xl">🎣</span>
              <div>
                <h3 className="text-xl font-semibold mb-2">Brook Trout</h3>
                <p className="text-gray-600">
                  Found in select lakes, brookies offer a unique challenge and stunning appearance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 bg-[var(--muted)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-[family-name:var(--font-playfair)] font-bold text-center mb-12">
            What&apos;s Included
          </h2>
          <div className="max-w-2xl mx-auto">
            <ul className="space-y-4">
              {[
                "Expert guide with 33+ years experience",
                "17-foot G3 pram boat",
                "All fishing tackle and equipment",
                "Flies and terminal tackle",
                "Lunch included on full day trips",
                "Local lake knowledge and fish-finding expertise",
                "Fishing instruction for all skill levels",
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-[var(--primary)] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What to Bring */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-[family-name:var(--font-playfair)] font-bold text-center mb-12">
            What to Bring
          </h2>
          <div className="max-w-2xl mx-auto">
            <ul className="space-y-4">
              {[
                "Valid BC Freshwater Fishing Licence (required)",
                "Layered clothing for variable weather",
                "Rain gear (just in case)",
                "Sunscreen and sunglasses",
                "Camera for those trophy shots",
                "Personal snacks and beverages",
                "Positive attitude and sense of adventure!",
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-[var(--secondary)] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[var(--primary)] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-[family-name:var(--font-playfair)] font-bold mb-4">
            Ready to Cast Your Line?
          </h2>
          <p className="text-xl mb-8">
            Book your fly fishing adventure today and experience the best of British Columbia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/rates"
              className="inline-block bg-white text-[var(--primary)] px-8 py-3 rounded-md font-semibold hover:bg-[var(--accent)] transition-colors"
            >
              View Rates
            </Link>
            <a
              href="tel:250-318-7180"
              className="inline-block border-2 border-white px-8 py-3 rounded-md font-semibold hover:bg-white hover:text-[var(--primary)] transition-colors"
            >
              Call (250) 318-7180
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
