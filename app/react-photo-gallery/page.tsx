'use client';

export default function GalleryPage() {
  const images = [
    'https://i.imgur.com/MNcN9X4.jpg',
    'https://i.imgur.com/2bDPUKh.jpg',
    'https://i.imgur.com/UqyLnP9.jpg',
    'https://i.imgur.com/hhX9ZV9.jpg',
    'https://i.imgur.com/IEu4z3S.jpg',
    'https://i.imgur.com/MZA72r1.jpg',
    'https://i.imgur.com/X5N71AN.jpg',
    'https://i.imgur.com/YxOqtuU.jpg',
    'https://i.imgur.com/U0iwW4r.jpg',
    'https://i.imgur.com/YHDJ09X.jpg',
    'https://i.imgur.com/tnENTHT.jpg',
    'https://i.imgur.com/Joy8R5O.jpg',
    'https://i.imgur.com/JuAhr1f.jpg',
    'https://i.imgur.com/m8iVY5D.jpg',
    'https://i.imgur.com/3u9h8mM.jpg',
    'https://i.imgur.com/zKGh3kz.jpg',
    'https://i.imgur.com/1Q5X1DD.jpg',
    'https://i.imgur.com/DLw2eHS.jpg',
    'https://i.imgur.com/YEm5ZTt.jpg',
    'https://i.imgur.com/eVzsZp1.jpg',
    'https://i.imgur.com/exwvlfL.jpg',
    'https://i.imgur.com/IB7DBEn.jpg',
    'https://i.imgur.com/gr1zeoB.png',
    'https://i.imgur.com/cN5ImRK.png',
    'https://i.imgur.com/inf4pyb.png',
    'https://i.imgur.com/flr4dd7.png',
    'https://i.imgur.com/S1GREVu.png',
    'https://i.imgur.com/M501YlN.png',
    'https://i.imgur.com/bI8uWSb.png',
    'https://i.imgur.com/KlvMJkS.png',
  ];

  return (
    <main className="min-h-screen p-8 bg-[#f4f9f4]">
      <h1 className="text-3xl font-bold text-center mb-8 text-green-800">Photo Gallery</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {images.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`Photo ${index + 1}`}
            className="w-full h-auto rounded-lg shadow-md object-cover"
          />
        ))}
      </div>
    </main>
  );
}
