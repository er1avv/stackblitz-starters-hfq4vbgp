import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f4f9f4] text-gray-800 font-sans px-6 py-8 space-y-12">
      {/* Hero Section */}
      <section className="text-center space-y-4">
        <h2 className="text-4xl font-bold text-green-800">🌿 Welcome to SERA City</h2>
        <p className="max-w-xl mx-auto text-lg">
          A sustainable, cultural, and innovative city located in the heart of Ras Al Khaimah.
        </p>
        <p className="italic text-sm text-gray-500">Rooted in Culture. Rising with Vision.</p>
      </section>

      {/* Vision & Mission Section */}
      <section className="bg-white p-6 rounded-xl shadow-lg max-w-3xl mx-auto space-y-4 border-l-4 border-green-500">
        <h3 className="text-2xl font-semibold text-green-700">🌟 Vision</h3>
        <p>
          To become one of the first pioneering cities in RAK and a global model for future urbanism — where tradition, innovation, wellness, and sustainability coexist in perfect harmony.
        </p>
        <h3 className="text-2xl font-semibold text-green-700">🎯 Mission</h3>
        <p>
          SERA City empowers communities through smart infrastructure, thriving cultural roots, and eco-conscious living — as one of Ras Al Khaimah’s first cities shaping the future of sustainable urban life.
        </p>
      </section>

      {/* Explore SERA */}
      <section className="space-y-6">
        <h3 className="text-2xl font-bold text-green-700 text-center">📍 Explore SERA</h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto text-sm">
          <li>🌳 Central Green Spine connecting all districts</li>
          <li>🎭 Cultural Quarter — arts, traditions, masjid, galleries</li>
          <li>💼 Innovation Hub — tech labs, startups, learning centers</li>
          <li>🌿 Eco Living — green homes, community gardens, solar farms</li>
          <li>🏥 Wellness District — hospital, spa, parklands, cafés</li>
          <li>📈 Business & Finance — towers, workspaces, urban plazas</li>
        </ul>
      </section>

      {/* CTA Section */}
      <section className="text-center space-y-6 mt-10">
        <h2 className="text-2xl font-bold text-green-800">Stay Connected</h2>
        <p className="text-gray-700">Explore updates and engage with the SERA community.</p>
        <div className="flex justify-center gap-4">
          <Link href="/real-time-updates">
            <button className="bg-green-700 text-white px-6 py-3 rounded-lg shadow-md hover:bg-green-800 transition">
              Real-Time Updates
            </button>
          </Link>
          <Link href="/community-engagement">
            <button className="bg-blue-700 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-800 transition">
              Community Engagement
            </button>
          </Link>
          <Link href="/sustainable-living">
            <button className="bg-yellow-700 text-white px-6 py-3 rounded-lg shadow-md hover:bg-yellow-800 transition">
              Sustainable Living Tips
            </button>
          </Link>
          {/* Gallery Button — Update the link here */}
          <Link href="/react-photo-gallery">  {/* Or change this to /Gallery depending on your folder name */}
            <button className="bg-purple-700 text-white px-6 py-3 rounded-lg shadow-md hover:bg-purple-800 transition">
              Explore Gallery
            </button>
          </Link>
        </div>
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
