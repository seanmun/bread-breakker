import WaitlistButton from "@/components/WaitlistButton";

export default function HowItWorks() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-b from-orange-50 to-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center">
            How Bread Breakker Works
          </h1>
          <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto">
            A simple weekly rhythm that transforms the way you cook and eat.
            Think fantasy league mechanics, but for home-cooked meals.
          </p>
        </div>
      </section>

      {/* Core Concept */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-orange-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">The Core Idea</h2>
          <p className="text-gray-700 mb-4">
            Bread Breakker helps small, invitation-only communities coordinate weekend feast
            cooking and swap leftovers in person every Sunday. The result? Everyone eats
            varied, high-quality, home-cooked meals all week long.
          </p>
          <p className="text-gray-700 font-semibold">
            Core value: <span className="text-orange-600">variety + quality + social fun</span>
          </p>
        </div>

        {/* Weekly Cycle */}
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Your Weekly Cycle</h2>

        <div className="space-y-8">
          {/* Step 1 */}
          <div className="flex gap-6">
            <div className="flex-shrink-0">
              <div className="bg-orange-600 rounded-full w-12 h-12 flex items-center justify-center">
                <span className="text-xl font-bold text-white">1</span>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Saturday: Cook Your Feast</h3>
              <p className="text-gray-600 mb-3">
                Prepare a large batch of your favorite dish. Post it to your Party (community group)
                with details like servings available, ingredients, allergens, and pickup window.
              </p>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-700">
                  <strong>Example:</strong> You make a big pot of Thai Red Curry (8 servings).
                  You keep 2 for yourself and list 6 servings for trade.
                </p>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex gap-6">
            <div className="flex-shrink-0">
              <div className="bg-orange-600 rounded-full w-12 h-12 flex items-center justify-center">
                <span className="text-xl font-bold text-white">2</span>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Browse & Plan Your Roster</h3>
              <p className="text-gray-600 mb-3">
                Check out what others in your Party are cooking. Claim servings you want or
                propose trades. Build your weekly meal roster (Monday through Sunday).
              </p>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-700">
                  <strong>Fantasy League Vibe:</strong> Just like drafting players, you're
                  building your meal lineup for the week!
                </p>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex gap-6">
            <div className="flex-shrink-0">
              <div className="bg-orange-600 rounded-full w-12 h-12 flex items-center justify-center">
                <span className="text-xl font-bold text-white">3</span>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Sunday: Swap Meet</h3>
              <p className="text-gray-600 mb-3">
                Meet your Party at the weekly meetup spot (announced by your admin). Exchange
                food in person, finalize trades, and pick up your claimed servings.
              </p>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-700">
                  <strong>Safe & Social:</strong> In-person exchanges build trust and community.
                  Plus, it's a great excuse to hang out with friends!
                </p>
              </div>
            </div>
          </div>

          {/* Step 4 */}
          <div className="flex gap-6">
            <div className="flex-shrink-0">
              <div className="bg-orange-600 rounded-full w-12 h-12 flex items-center justify-center">
                <span className="text-xl font-bold text-white">4</span>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Monday-Sunday: Enjoy Variety</h3>
              <p className="text-gray-600 mb-3">
                Throughout the week, enjoy your diverse lineup of home-cooked meals. No cooking
                required on busy weeknights—just reheat and eat!
              </p>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-700">
                  <strong>The Result:</strong> Thai curry Monday, lasagna Tuesday, tacos Wednesday...
                  all homemade, all delicious, zero repetition.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Key Features</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-2">🔒 Private Parties</h3>
              <p className="text-gray-600 text-sm">
                Invitation-only groups. No public discovery. Your community, your rules.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-2">🔄 1:1 Trading</h3>
              <p className="text-gray-600 text-sm">
                Offer servings for servings. Simple, fair, and flexible. IOUs supported.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-2">⚠️ Allergen Matching</h3>
              <p className="text-gray-600 text-sm">
                Set your allergies once. Get automatic warnings when viewing incompatible dishes.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-2">📋 Ingredients Required</h3>
              <p className="text-gray-600 text-sm">
                Every plan lists ingredients. Transparency and safety built-in.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-2">📍 Weekly Meetups</h3>
              <p className="text-gray-600 text-sm">
                Admins announce time and location. In-person exchanges only.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-2">📊 Weekly Roster</h3>
              <p className="text-gray-600 text-sm">
                Visualize your meal lineup for the week. Plan, claim, and organize.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-2">💬 Party Chat</h3>
              <p className="text-gray-600 text-sm">
                Coordinate with your community. Discuss recipes, logistics, and more.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-2">🔔 Smart Notifications</h3>
              <p className="text-gray-600 text-sm">
                Stay updated on new posts, trade offers, meetup announcements, and more.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trading System */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">How Trading Works</h2>

        <div className="space-y-6">
          <div className="border-l-4 border-orange-600 pl-6">
            <h3 className="font-bold text-gray-900 mb-2">Claims</h3>
            <p className="text-gray-600">
              Reserve servings from someone else's plan. Simple one-click claim.
              Servings are held for you until the Sunday swap.
            </p>
          </div>

          <div className="border-l-4 border-orange-600 pl-6">
            <h3 className="font-bold text-gray-900 mb-2">1:1 Trades</h3>
            <p className="text-gray-600">
              Offer your servings in exchange for someone else's. Both parties accept,
              and the trade is locked in for Sunday pickup.
            </p>
          </div>

          <div className="border-l-4 border-orange-600 pl-6">
            <h3 className="font-bold text-gray-900 mb-2">IOUs (Future Trades)</h3>
            <p className="text-gray-600">
              Promise future servings in exchange for current ones. Honor system with
              community accountability. Great for building trust!
            </p>
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="bg-orange-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Roles in Your Party</h2>

          <div className="space-y-4">
            <div className="bg-white rounded-lg p-6">
              <h3 className="font-bold text-gray-900 mb-2">👤 Member</h3>
              <p className="text-gray-600">
                Post cooking plans, list servings, claim dishes, make trades, and build
                your weekly roster.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6">
              <h3 className="font-bold text-gray-900 mb-2">👑 Party Admin</h3>
              <p className="text-gray-600">
                Moderates the Party, sets swap rules, manages invitations, and announces
                weekly meetup events (time and location).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-orange-600 rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-orange-100">
            Join the waitlist and be among the first to experience Bread Breakker.
          </p>
          <WaitlistButton variant="secondary" className="bg-white hover:bg-gray-100" />
        </div>
      </section>
    </div>
  );
}
