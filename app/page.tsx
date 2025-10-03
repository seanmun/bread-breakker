import Link from "next/link";
import WaitlistButton from "@/components/WaitlistButton";

export default function Home() {
  return (
    <div className="bg-gradient-to-b from-orange-50 to-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Cook Big. Trade Smart. <span className="text-orange-600">Eat Better.</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Join small, invitation-only communities to coordinate weekend feast cooking
            and swap leftovers every Sunday. Enjoy varied, home-cooked meals all week long.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <WaitlistButton />
            <Link
              href="/how-it-works"
              className="border-2 border-orange-600 text-orange-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-orange-50 transition"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Why Bread Breakker?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <div className="text-4xl mb-4">🍳</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Cook Once, Eat All Week</h3>
            <p className="text-gray-600">
              Coordinate with your community to cook big on weekends, then trade portions
              for incredible variety throughout the week.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <div className="text-4xl mb-4">🤝</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Fantasy League for Food</h3>
            <p className="text-gray-600">
              Use game-like mechanics to plan your roster, make trades, and build your
              weekly meal lineup with friends and neighbors.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <div className="text-4xl mb-4">🛡️</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Safe & Local</h3>
            <p className="text-gray-600">
              Private, invite-only groups with built-in allergen matching and weekly
              Sunday meetups for in-person exchanges.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Preview */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Simple Weekly Rhythm
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-600">1</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Saturday: Cook</h3>
              <p className="text-gray-600 text-sm">Prepare your feast and post your servings</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-600">2</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Sunday: Swap</h3>
              <p className="text-gray-600 text-sm">Meet up, trade portions, finalize your roster</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-600">3</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Mon-Sun: Enjoy</h3>
              <p className="text-gray-600 text-sm">Eat varied, quality meals all week</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-600">4</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Repeat</h3>
              <p className="text-gray-600 text-sm">Build community, week after week</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-orange-600 rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Meals?</h2>
          <p className="text-xl mb-8 text-orange-100">
            Join the waitlist and be the first to experience Bread Breakker.
          </p>
          <WaitlistButton variant="secondary" className="bg-white hover:bg-gray-100" />
        </div>
      </section>
    </div>
  );
}
