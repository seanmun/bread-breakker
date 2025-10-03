import Image from "next/image";
import WaitlistButton from "@/components/WaitlistButton";

export default function About() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-b from-orange-50 to-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center">
            About Bread Breakker
          </h1>
          <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto">
            Building the future of community-powered home cooking, one swap at a time.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-orange-50 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
          <p className="text-gray-700 text-lg mb-4">
            We believe everyone deserves access to varied, high-quality, home-cooked meals—without
            spending hours in the kitchen every night.
          </p>
          <p className="text-gray-700 text-lg">
            Bread Breakker empowers small communities to cook together, trade smart, and build
            meaningful connections around food. We're bringing the spirit of neighborhood potlucks
            into the modern age with game-like mechanics that make coordination fun and effortless.
          </p>
        </div>

        {/* Story */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
          <div className="prose prose-lg max-w-none text-gray-700">
            <p className="mb-4">
              Bread Breakker was born from a simple frustration: cooking for one (or two) is inefficient,
              repetitive, and often uninspiring. But cooking big batches means eating the same thing
              all week. There had to be a better way.
            </p>
            <p className="mb-4">
              The idea hit us during a casual conversation about fantasy sports leagues. What if we
              applied those same game mechanics—rosters, trades, matchups—to home cooking? What if
              small groups of friends could coordinate weekend cooking and swap portions like trading
              fantasy players?
            </p>
            <p>
              We built Bread Breakker to make that vision a reality. A platform that combines the social
              fun of fantasy leagues with the practical benefits of meal planning and community
              connection.
            </p>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Meet the Co-Founders</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Richard Krzemien */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="relative h-80 bg-gradient-to-br from-orange-400 to-orange-600">
                <Image
                  src="/images/team/richard-krzemien.png"
                  alt="Richard Krzemien"
                  fill
                  className="object-cover object-top"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-1">Richard Krzemien</h3>
                <p className="text-orange-600 font-semibold mb-4">Co-Founder & Chef Product Officer</p>
                <p className="text-gray-600 mb-4">
                  Richard grew up in a big Italian family where food wasn't just sustenance—it was love,
                  tradition, and connection. Every Saturday, he and his wife cook a feast that could feed
                  eight, even though it's just the two of them. Come Sunday, his extended family gathers
                  for their weekly ritual: everyone brings their Saturday specialties—from nonna's ragù
                  to his cousin's carbonara—and they trade leftovers. No one eats the same meal twice,
                  everyone gets variety, and the food is always spectacular because each person makes their
                  signature dish. Bread Breakker was born from this tradition, scaled for communities everywhere.
                </p>
                <p className="text-gray-600 text-sm italic">
                  "In my family, Sunday isn't just about leftovers—it's about abundance, variety, and staying connected."
                </p>
              </div>
            </div>

            {/* Sean Munley */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="relative h-80 bg-gradient-to-br from-orange-400 to-orange-600">
                <Image
                  src="/images/team/sean-munley.png"
                  alt="Sean Munley"
                  fill
                  className="object-cover object-top"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-1">Sean Munley</h3>
                <p className="text-orange-600 font-semibold mb-4">Co-Founder & Chef Technology Officer</p>
                <p className="text-gray-600 mb-4">
                  Sean is a full-stack engineer with expertise in scalable systems, real-time applications,
                  and developer experience. He architects the technical infrastructure that powers seamless
                  coordination and trading for communities of home cooks. With a deep belief that great
                  software should feel invisible, he focuses on building tools that just work—so people
                  can spend less time clicking and more time cooking, eating, and connecting.
                </p>
                <p className="text-gray-600 text-sm italic">
                  "Great software feels invisible. It just works, so people can focus on what matters."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Our Values</h2>

        <div className="space-y-6">
          <div className="border-l-4 border-orange-600 pl-6">
            <h3 className="font-bold text-gray-900 mb-2 text-xl">🤝 Community First</h3>
            <p className="text-gray-600">
              We prioritize trust, safety, and meaningful connections. Bread Breakker is designed
              for small, close-knit groups where relationships matter.
            </p>
          </div>

          <div className="border-l-4 border-orange-600 pl-6">
            <h3 className="font-bold text-gray-900 mb-2 text-xl">🎮 Playful & Fun</h3>
            <p className="text-gray-600">
              Cooking and meal planning shouldn't feel like a chore. We borrow from fantasy leagues
              to make coordination engaging and enjoyable.
            </p>
          </div>

          <div className="border-l-4 border-orange-600 pl-6">
            <h3 className="font-bold text-gray-900 mb-2 text-xl">🛡️ Safety & Transparency</h3>
            <p className="text-gray-600">
              Allergen matching, ingredient transparency, and in-person exchanges ensure everyone
              feels safe and informed.
            </p>
          </div>

          <div className="border-l-4 border-orange-600 pl-6">
            <h3 className="font-bold text-gray-900 mb-2 text-xl">🌱 Sustainable & Local</h3>
            <p className="text-gray-600">
              By encouraging home cooking and reducing food waste, we support healthier lifestyles
              and more sustainable communities.
            </p>
          </div>
        </div>
      </section>

      {/* Contact/CTA */}
      <section className="bg-orange-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Want to Learn More?</h2>
            <p className="text-xl text-gray-600 mb-8">
              Join our waitlist or reach out to us directly. We'd love to hear from you!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <WaitlistButton />
              <a
                href="mailto:hello@breadbreakker.com"
                className="border-2 border-orange-600 text-orange-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-white transition"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
