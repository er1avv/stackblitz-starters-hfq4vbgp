'use client';

export default function RealTimeUpdates() {
  return (
    <main className="min-h-screen bg-[#f4f9f4] text-gray-800 font-sans px-6 py-10 space-y-10">
      <section className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-green-700">🔔 Real-Time Updates</h1>
        <p className="max-w-xl mx-auto text-lg">
          Stay informed with the latest announcements and news about SERA City.
        </p>
      </section>

      {/* News Item 1 */}
      <section className="bg-white border-l-4 border-green-500 rounded-lg shadow-md p-6 max-w-3xl mx-auto">
        <h2 className="text-xl font-bold text-green-800">📣 SERA City — Coming Soon!</h2>
        <p className="text-gray-700 mt-2">
          Exciting developments are underway! SERA City is coming soon — a groundbreaking urban space
          where culture, sustainability, and innovation thrive together. Stay tuned for real-time updates
          as we build the city of tomorrow, today.
        </p>
        <p className="text-gray-500 text-sm mt-4">Posted on: April 27, 2025</p>
      </section>

      {/* News Item 2 */}
      <section className="bg-white border-l-4 border-green-500 rounded-lg shadow-md p-6 max-w-3xl mx-auto">
        <h2 className="text-xl font-bold text-green-800">🌱 A New Era of Sustainability!</h2>
        <p className="text-gray-700 mt-2">
          As part of our commitment to sustainability, SERA City will feature state-of-the-art green infrastructure,
          renewable energy solutions, and eco-friendly living spaces. Our future residents will enjoy a harmonious
          environment where nature and technology coexist.
        </p>
        <p className="text-gray-500 text-sm mt-4">Posted on: April 26, 2025</p>
      </section>

      {/* News Item 3 */}
      <section className="bg-white border-l-4 border-green-500 rounded-lg shadow-md p-6 max-w-3xl mx-auto">
        <h2 className="text-xl font-bold text-green-800">🏙️ Innovation Hub Taking Shape!</h2>
        <p className="text-gray-700 mt-2">
          The SERA City Innovation Hub is starting to take shape! It will become a home for startups, tech labs,
          and forward-thinking entrepreneurs. Our goal is to create a space where ideas can flourish and transform
          into real-world solutions.
        </p>
        <p className="text-gray-500 text-sm mt-4">Posted on: April 25, 2025</p>
      </section>

    </main>
  );
}
