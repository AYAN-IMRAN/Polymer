import React from 'react';

function Companies() {
  const logos = [
    'https://www.polymer.co/_next/static/media/piratewires.0c9a58ab.svg',
    'https://www.polymer.co/_next/static/media/tixel.e20f1cc9.svg',
    'https://www.polymer.co/_next/static/media/campfire.3d534f20.svg',
    'https://www.polymer.co/_next/static/media/filebase.cb90e8c8.svg',
    'https://www.polymer.co/_next/static/media/eeetwell.c65a1517.svg',
    'https://www.polymer.co/_next/static/media/leland.8fd46adf.svg',
    'https://www.polymer.co/_next/static/media/helio.ae6f8d4e.svg',
    'https://www.polymer.co/_next/static/media/makelog.d1a06a44.svg',
    'https://www.polymer.co/_next/static/media/helium.c7fb184c.svg',
    'https://www.polymer.co/_next/static/media/cala.b2b8ca30.svg',
  ];

  return (
    <section className="w-full bg-gray-50 py-12 px-16 mt-20">
      <div className="max-w-6xl mx-auto text-center">
        <h4 className="text-gray-500 text-lg mb-8 font-semibold">Helping to grow the next generation of companies</h4>

        {/* Logos Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 place-items-center">
          {logos.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`Company Logo ${i + 1}`}
              className="h-10 w-auto object-contain opacity-100 hover:opacity-70 transition"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Companies;
