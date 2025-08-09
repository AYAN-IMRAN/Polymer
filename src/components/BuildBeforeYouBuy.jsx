import React from 'react';

function BuildBeforeYouBuy() {
  return (
    <section className="w-[96%] rounded-md mt-8 flex flex-col items-center overflow-visible">
      
      {/* Gray Background + Text */}
      <div className="w-full bg-gray-100 flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-12 sm:py-20 relative z-20">
        <h1 className="text-black text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight max-w-3xl">
          Build before you buy
        </h1>
        <p className="text-gray-700 text-base sm:text-lg leading-relaxed max-w-2xl mt-4">
          Explore our applicant tracking software, build out your job board, and invite your team. 
          Take all the time you need to evaluate the platform.
        </p>
      </div>

      {/* Image - Overlapping Both Sections but with breathing space */}
      <div className="relative w-full flex justify-center  -mt-8 sm:-mt-10 mb-4 sm:mb-6 z-30">
        <img
          src="https://www.polymer.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fbillboard.5d18896b.png&w=1494&q=75"
          alt="Polymer App Screenshot"
          className="w-full md:w-[90%] lg:w-[85%] max-w-[1600px] rounded-lg"
        />
      </div>

      {/* Gradient Section */}
      <div className="w-full bg-gradient-to-r from-[#FBD7FE] to-[#FDDCD6] rounded-md pt-6 sm:pt-10 pb-12 sm:pb-20 relative z-10 ">
        <div className="w-full px-8 sm:px-14 flex flex-col items-center text-center gap-6 ">
          <h2 className="text-black text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight max-w-3xl mt-12" >
            Get started with Polymer today
          </h2>
          <p className="text-gray-700 text-base sm:text-lg leading-relaxed max-w-2xl">
            No matter what type of organization, from local brick-and-mortar shops 
            to distributed tech startups, Polymer is the best way to grow a team.
          </p>
          <button className="py-3 px-6 bg-black text-white rounded-md font-medium hover:bg-gray-800 transition">
            Sign up free
          </button>
        </div>
      </div>
    </section>
  );
}

export default BuildBeforeYouBuy;
