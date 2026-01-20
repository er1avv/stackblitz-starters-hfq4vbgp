// app/brochure.tsx

export default function Brochure() {
  return (
    <main className="min-h-screen bg-[#f4f9f4] text-gray-800 font-sans px-6 py-10 space-y-10">
      <section className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-green-700">SERA City Brochure</h1>
        <p className="max-w-xl mx-auto text-lg">
          Dive into the vision, design, and future of SERA City through our beautifully designed brochure.
        </p>
        <p className="italic text-sm text-gray-500">
          A glimpse into tradition, innovation, and sustainability.
        </p>
      </section>

      <section className="flex justify-center">
        <img
          src="https://i.imgur.com/VJKKBLe.png"
          alt="SERA City Brochure"
          className="w-full max-w-4xl rounded-lg shadow-lg"
        />
      </section>

      <section className="text-center">
        <a
          href="https://i.imgur.com/VJKKBLe.png"
          className="inline-block mt-6 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
          download
        >
          Download Brochure (Image)
        </a>
      </section>
    </main>
  );
}
