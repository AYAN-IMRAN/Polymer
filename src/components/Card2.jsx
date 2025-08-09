import React from 'react';

function Card2() {
  return (
    <section className="w-[96%] bg-[#F4F4F4] py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12">
        
        {/* Left Content */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-bold text-black mb-4 leading-snug">
            Keep track of <br /> everything
          </h1>
          <p className="text-gray-700 mb-8 leading-relaxed max-w-lg">
            A robust notification system ensures you'll never miss a thing.
            You'll have a clear overview of everything that happens within your hiring teams.
          </p>
        </div>

        {/* Right Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="https://www.polymer.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fnotifications-feature.a2ce8d38.png&w=1494&q=75"
            alt="Hiring workflow"
            className="w-full max-w-md h-auto object-contain rounded-lg shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}

export default Card2;
