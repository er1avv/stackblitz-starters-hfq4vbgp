import Link from "next/link";

export default function SustainableLiving() {
  return (
    <main className="min-h-screen bg-[#f4f9f4] text-gray-800 font-sans px-6 py-8 space-y-12">
      
      {/* Hero Section */}
      <section className="text-center space-y-4">
        <h2 className="text-4xl font-bold text-green-800">🌿 Sustainable Living with SERA City</h2>
        <p className="max-w-xl mx-auto text-lg">
          At SERA City, we believe that every small step toward sustainability can have a big impact. Discover how you can live greener, smarter, and more eco-friendly within our innovative community.
        </p>
        <p className="italic text-sm text-gray-500">Together, we build a better world for future generations.</p>
      </section>

      {/* Sustainable Living Tips Section */}
      <section className="space-y-8">
        <h3 className="text-3xl font-bold text-green-800 text-center">🌿 Simple Tips for a Sustainable Lifestyle</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Tip 1 */}
          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition">
            <div className="text-4xl text-green-700 mb-4">🌱</div>
            <h4 className="text-2xl font-semibold">Use Solar Power</h4>
            <p className="text-gray-600">
              Solar energy is a clean, renewable resource that’s easy to implement in your home or business. SERA City is designed with solar-powered infrastructure to ensure maximum sustainability.
            </p>
            <ul className="list-disc ml-4 mt-2 text-gray-500">
              <li>Reduces carbon footprint</li>
              <li>Decreases energy costs</li>
              <li>Supports renewable energy growth</li>
            </ul>
          </div>

          {/* Tip 2 */}
          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition">
            <div className="text-4xl text-green-700 mb-4">💧</div>
            <h4 className="text-2xl font-semibold">Conserve Water</h4>
            <p className="text-gray-600">
              Water conservation is crucial in maintaining a balanced ecosystem. SERA City offers green spaces and water-saving tech to inspire water-efficient living.
            </p>
            <ul className="list-disc ml-4 mt-2 text-gray-500">
              <li>Install low-flow fixtures</li>
              <li>Use rainwater harvesting systems</li>
              <li>Opt for drought-resistant landscaping</li>
            </ul>
          </div>

          {/* Tip 3 */}
          <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition">
            <div className="text-4xl text-green-700 mb-4">🚲</div>
            <h4 className="text-2xl font-semibold">Sustainable Transportation</h4>
            <p className="text-gray-600">
              Reduce reliance on fossil fuels by using electric vehicles (EVs), biking, or taking public transport. SERA City offers integrated green transport solutions like bike lanes and EV charging stations.
            </p>
            <ul className="list-disc ml-4 mt-2 text-gray-500">
              <li>Electric vehicle charging stations</li>
              <li>Bike-sharing programs</li>
              <li>Walkable neighborhoods</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="text-center space-y-6 mt-10">
        <h2 className="text-2xl font-bold text-green-800">Join the Green Movement</h2>
        <p className="text-gray-700">
          Your actions can make a difference. Share your own sustainable living tips with the SERA City community and help us create a cleaner, greener future.
        </p>
        <Link href="/community-engagement">
          <button className="bg-green-700 text-white px-6 py-3 rounded-lg shadow-md hover:bg-green-800 transition">
            Share Your Tips
          </button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="text-center text-xs text-gray-500 border-t pt-4">
        <p>&copy; 2025 SERA City. All rights reserved.</p>
        <div className="space-x-2 mt-2">
          <a href="#" className="underline">Instagram</a>
          <a href="#" className="underline">Twitter</a>
          <a href="#" className="underline">Contact</a>
        </div>
      </footer>
    </main>
  );
}
