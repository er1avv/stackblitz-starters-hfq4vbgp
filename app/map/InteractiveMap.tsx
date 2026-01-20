'use client';

import { useState } from 'react';

export default function InteractiveMap() {
  const [selectedZone, setSelectedZone] = useState<string | null>(null);

  const zones = [
    { name: 'Cultural Quarter', description: 'Arts, traditions, masjid, galleries', top: '22%', left: '30%' },
    { name: 'Innovation Hub', description: 'Tech labs, startups, learning centers', top: '40%', left: '63%' },
    { name: 'Eco Living', description: 'Green homes, gardens, solar farms', top: '58%', left: '22%' },
    { name: 'Wellness District', description: 'Hospital, spa, cafés, parklands', top: '51%', left: '77%' },
    { name: 'Business & Finance', description: 'Towers, workspaces, urban plazas', top: '32%', left: '55%' },
    { name: 'Central Green Spine', description: 'Nature corridor connecting all districts', top: '73%', left: '50%' },
  ];

  return (
    <main className="min-h-screen bg-[#f4f9f4] text-gray-800 font-sans px-6 py-10 space-y-10">
      <section className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-green-700">SERA City Interactive Map</h1>
        <p className="max-w-xl mx-auto text-lg">
          Click on the pins below to explore each district of SERA City and discover its features.
        </p>
      </section>

      {/* Map Area with Pins */}
      <section className="relative w-full max-w-5xl h-[500px] mx-auto rounded-lg shadow-lg overflow-hidden">
        {/* Map Image */}
        <img
          src="https://imgur.com/6TcIQiT.png"
          alt="SERA City Map"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Pins */}
        {zones.map((zone, index) => (
          <button
            key={index}
            onClick={() => setSelectedZone(zone.name)}
            className="absolute z-10 w-5 h-5 bg-green-700 rounded-full border-2 border-white hover:scale-125 transition-all duration-200 shadow-md"
            style={{ top: zone.top, left: zone.left, transform: 'translate(-50%, -50%)' }}
            title={zone.name}
          />
        ))}
      </section>

      {/* Zone Info Box */}
      {selectedZone && (
        <section className="max-w-xl mx-auto bg-white border-l-4 border-green-500 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-green-800">{selectedZone}</h2>
          <p className="text-gray-700 mt-2">
            {zones.find((z) => z.name === selectedZone)?.description}
          </p>
        </section>
      )}
    </main>
  );
}
