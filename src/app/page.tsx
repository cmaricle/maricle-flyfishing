import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import ParallaxHero from "@/components/ParallaxHero";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <>
      {/* Hero Section with Parallax */}
      <ParallaxHero
        backgroundImage="/images/hero-lake.jpg"
        minHeight="100vh"
        overlayOpacity={0.5}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center text-white pt-32">
          <ScrollReveal direction="none" duration={800}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-[family-name:var(--font-playfair)] font-bold mb-6">
              Have You Ever Wanted to<br />&quot;Walk on Water&quot;?
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={200} direction="none" duration={800}>
            <p className="text-xl sm:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
              Experience premium fly fishing and ice fishing adventures in British Columbia&apos;s most pristine lakes
            </p>
          </ScrollReveal>
          <ScrollReveal delay={400} direction="up">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/fly-fishing"
                className="bg-[var(--accent)] text-[var(--primary-dark)] px-8 py-3 rounded-md font-semibold hover:bg-white hover:scale-105 transition-all"
              >
                Fly Fishing Tours
              </Link>
              <Link
                href="/ice-fishing"
                className="border-2 border-white px-8 py-3 rounded-md font-semibold hover:bg-white hover:text-[var(--primary-dark)] hover:scale-105 transition-all"
              >
                Ice Fishing Tours
              </Link>
            </div>
          </ScrollReveal>

          {/* Scroll indicator */}
          <ScrollReveal delay={800} direction="none">
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
              <svg
                className="w-6 h-6 text-white opacity-70"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </div>
          </ScrollReveal>
        </div>
      </ParallaxHero>

      {/* Features Section */}
      <section className="py-20 bg-[var(--muted)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-3xl sm:text-4xl font-[family-name:var(--font-playfair)] font-bold text-center mb-12">
              The Best of British Columbia
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <ScrollReveal delay={0}>
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                <div
                  className="h-48 bg-cover bg-center"
                  style={{ backgroundImage: "url('/images/pristine-lakes.jpg')" }}
                />
                <div className="p-6">
                  <h3 className="text-xl font-[family-name:var(--font-playfair)] font-semibold mb-3">
                    Pristine & Productive Lakes
                  </h3>
                  <p className="text-gray-600">
                    Spend a day fly fishing some of the most pristine and productive small lakes in British Columbia&apos;s Thompson River valley.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Feature 2 */}
            <ScrollReveal delay={150}>
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                <div
                  className="h-48 bg-cover bg-center"
                  style={{ backgroundImage: "url('/images/bc-wilderness.jpg')" }}
                />
                <div className="p-6">
                  <h3 className="text-xl font-[family-name:var(--font-playfair)] font-semibold mb-3">
                    Over 50 Years of Expertise
                  </h3>
                  <p className="text-gray-600">
                    Benefit from over five decades of small lake ecology knowledge and understanding of salmonid behavior patterns.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Feature 3 */}
            <ScrollReveal delay={300}>
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                <div
                  className="h-48 bg-cover bg-center"
                  style={{ backgroundImage: "url('/images/premium-fishing.jpg')" }}
                />
                <div className="p-6">
                  <h3 className="text-xl font-[family-name:var(--font-playfair)] font-semibold mb-3">
                    Experience Premium Fishing
                  </h3>
                  <p className="text-gray-600">
                    With 33 years of experience with the Fish & Wildlife Branch, Steve brings unparalleled expertise to every trip.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <div>
                <h2 className="text-3xl sm:text-4xl font-[family-name:var(--font-playfair)] font-bold mb-6">
                  Meet Your Guide: Steve Maricle
                </h2>
                <p className="text-gray-600 mb-4">
                  With 33 years of experience working with British Columbia&apos;s Fish & Wildlife Branch, Steve brings a lifetime of knowledge to every fishing adventure.
                </p>
                <p className="text-gray-600 mb-6">
                  From managing Thompson steelhead across three major watersheds to installing the first permanent electronic fish counting stations in North America, Steve&apos;s expertise is unmatched.
                </p>
                <Link
                  href="/about"
                  className="inline-block bg-[var(--primary)] text-white px-6 py-3 rounded-md font-semibold hover:bg-[var(--primary-dark)] hover:scale-105 transition-all"
                >
                  Learn More About Steve
                </Link>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right" delay={200}>
              <div
                className="rounded-lg h-80 bg-cover bg-center shadow-lg hover:shadow-2xl transition-shadow"
                style={{ backgroundImage: "url('/images/steve.jpg')" }}
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[var(--primary)] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <ScrollReveal delay={0}>
              <div>
                <div className="text-4xl sm:text-5xl font-bold mb-2">33+</div>
                <div className="text-sm sm:text-base opacity-80">Years with Fish & Wildlife</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <div>
                <div className="text-4xl sm:text-5xl font-bold mb-2">50+</div>
                <div className="text-sm sm:text-base opacity-80">Years of Lake Knowledge</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <div>
                <div className="text-4xl sm:text-5xl font-bold mb-2">12</div>
                <div className="text-sm sm:text-base opacity-80">Lakes Restored</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={300}>
              <div>
                <div className="text-4xl sm:text-5xl font-bold mb-2">100%</div>
                <div className="text-sm sm:text-base opacity-80">Passion for Fishing</div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-[var(--muted)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ScrollReveal direction="left">
              <div>
                <h2 className="text-3xl sm:text-4xl font-[family-name:var(--font-playfair)] font-bold mb-6">
                  Book Your Adventure
                </h2>
                <p className="text-gray-600 mb-8">
                  Ready to experience the best fly fishing British Columbia has to offer? Get in touch to book your trip or ask any questions.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 bg-[var(--primary)] rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold">Phone</p>
                      <a href="tel:250-318-7180" className="text-[var(--primary)] hover:underline">(250) 318-7180</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 bg-[var(--primary)] rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold">Email</p>
                      <a href="mailto:maricleflyfishing@gmail.com" className="text-[var(--primary)] hover:underline">maricleflyfishing@gmail.com</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 bg-[var(--primary)] rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold">Location</p>
                      <p className="text-gray-600">Kamloops, BC</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right" delay={200}>
              <ContactForm />
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
