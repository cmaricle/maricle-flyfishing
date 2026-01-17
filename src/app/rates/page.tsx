import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Rates & Booking | Maricle Fly Fishing Adventures",
  description: "View our fly fishing tour rates. Full day and half day options available for one or two anglers.",
};

export default function RatesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-[var(--primary-dark)] text-white py-20 pt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-[family-name:var(--font-playfair)] font-bold mb-4">
            Rates & Booking
          </h1>
          <p className="text-xl max-w-2xl mx-auto">
            Simple, transparent pricing for unforgettable fishing experiences
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Full Day */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden border-2 border-[var(--primary)]">
              <div className="bg-[var(--primary)] text-white p-6 text-center">
                <h2 className="text-2xl font-[family-name:var(--font-playfair)] font-bold">Full Day</h2>
                <p className="text-sm opacity-90">Lunch Included</p>
              </div>
              <div className="p-8">
                <div className="space-y-6">
                  <div className="text-center pb-6 border-b">
                    <p className="text-gray-500 mb-2">One Angler</p>
                    <p className="text-4xl font-bold text-[var(--primary)]">$600<span className="text-lg font-normal">.00</span></p>
                    <p className="text-sm text-gray-500">includes GST</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-500 mb-2">Two Anglers</p>
                    <p className="text-4xl font-bold text-[var(--primary)]">$700<span className="text-lg font-normal">.00</span></p>
                    <p className="text-sm text-gray-500">includes GST</p>
                  </div>
                </div>
                <div className="mt-8 p-4 bg-[var(--muted)] rounded-lg">
                  <p className="text-sm text-gray-600 text-center">
                    <strong>Multi-day discount available!</strong><br />
                    Contact for pricing on consecutive day bookings.
                  </p>
                </div>
              </div>
            </div>

            {/* Half Day */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
              <div className="bg-[var(--secondary)] text-white p-6 text-center">
                <h2 className="text-2xl font-[family-name:var(--font-playfair)] font-bold">Half Day</h2>
                <p className="text-sm opacity-90">Morning or Afternoon</p>
              </div>
              <div className="p-8">
                <div className="space-y-6">
                  <div className="text-center pb-6 border-b">
                    <p className="text-gray-500 mb-2">One Angler</p>
                    <p className="text-4xl font-bold text-[var(--secondary)]">$450<span className="text-lg font-normal">.00</span></p>
                    <p className="text-sm text-gray-500">includes GST</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-500 mb-2">Two Anglers</p>
                    <p className="text-4xl font-bold text-[var(--secondary)]">$550<span className="text-lg font-normal">.00</span></p>
                    <p className="text-sm text-gray-500">includes GST</p>
                  </div>
                </div>
                <div className="mt-8 p-4 bg-[var(--muted)] rounded-lg">
                  <p className="text-sm text-gray-600 text-center">
                    Perfect for those with limited time or wanting to experience a sampler trip.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 bg-[var(--muted)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-[family-name:var(--font-playfair)] font-bold text-center mb-12">
            What&apos;s Included in Your Trip
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { icon: "🚤", title: "Boat & Equipment", desc: "17-foot G3 pram with all necessary gear" },
              { icon: "🎣", title: "Tackle & Flies", desc: "Quality rods, reels, and proven fly patterns" },
              { icon: "🍽️", title: "Lunch (Full Day)", desc: "Delicious lunch provided on full day trips" },
              { icon: "🧭", title: "Expert Guidance", desc: "33+ years of professional expertise" },
              { icon: "📚", title: "Instruction", desc: "Tips and techniques for all skill levels" },
              { icon: "📍", title: "Local Knowledge", desc: "Access to prime fishing locations" },
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-4 bg-white p-6 rounded-lg shadow-sm">
                <span className="text-3xl">{item.icon}</span>
                <div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Terms & Conditions */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-[family-name:var(--font-playfair)] font-bold text-center mb-12">
            Important Information
          </h2>
          <div className="space-y-8">
            <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-lg">
              <h3 className="font-semibold text-amber-800 mb-2">Fishing Licence Required</h3>
              <p className="text-amber-700">
                All clients must have a valid BC Freshwater Fishing Licence. Licences can be purchased online at the BC Government website before your trip.
              </p>
            </div>

            <div className="bg-white border border-gray-200 p-6 rounded-lg">
              <h3 className="font-semibold mb-2">Booking & Deposits</h3>
              <p className="text-gray-600">
                A deposit is required to secure your booking. PayPal is available for your convenience. Please contact Steve directly to arrange payment and confirm your trip details.
              </p>
            </div>

            <div className="bg-white border border-gray-200 p-6 rounded-lg">
              <h3 className="font-semibold mb-2">Gratuities</h3>
              <p className="text-gray-600">
                Gratuities are not included in the quoted rates but are always appreciated for exceptional service.
              </p>
            </div>

            <div className="bg-white border border-gray-200 p-6 rounded-lg">
              <h3 className="font-semibold mb-2">Weather & Cancellations</h3>
              <p className="text-gray-600">
                Safety is our priority. In the event of severe weather, trips may be rescheduled. Please discuss cancellation policies when booking.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[var(--primary)] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-[family-name:var(--font-playfair)] font-bold mb-4">
            Ready to Book Your Adventure?
          </h2>
          <p className="text-xl mb-8">
            Contact Steve today to check availability and reserve your spot.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:250-318-7180"
              className="inline-flex items-center justify-center gap-2 bg-white text-[var(--primary)] px-8 py-3 rounded-md font-semibold hover:bg-[var(--accent)] transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              (250) 318-7180
            </a>
            <a
              href="mailto:maricleflyfishing@gmail.com"
              className="inline-flex items-center justify-center gap-2 border-2 border-white px-8 py-3 rounded-md font-semibold hover:bg-white hover:text-[var(--primary)] transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Email Steve
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
