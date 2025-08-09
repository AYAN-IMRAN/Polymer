import React from 'react';

function Card3() {
  return (
    <section className="w-[96%] bg-[#F4F4F4] py-16 px-10 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12">
        
                {/* left Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="https://www.polymer.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fteam-feature.2ad51053.png&w=1494&q=75"
            alt="Hiring workflow"
            className="w-full max-w-md h-auto object-contain rounded-lg shadow-lg"
          />
        </div>

        {/* Right Content */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-bold text-black mb-4 leading-snug">
           Work together
          </h1>
          <p className="text-gray-700 mb-8 leading-relaxed max-w-lg">
            Polymer is set up to allow everyone on your team to contribute to the hiring effort. With features like user roles and job assignments, you can easily divvy up the work and get everyone involved.
          </p>
        </div>


      </div>
    </section>
  );
}

export default Card3;
