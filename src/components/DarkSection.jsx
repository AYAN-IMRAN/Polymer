import React from 'react';
import { Moon, Terminal } from 'lucide-react';

function DarkSection() {
  return (
    <section className="w-[96%] bg-black rounded-md py-16 px-6 md:px-12 text-white space-y-12">
      
      {/* Heading + Description */}
      <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-[#FBD7FE] to-[#FDDCD6] text-3xl md:text-4xl font-bold leading-tight">
          Tailor your experience
        </h1>
        <p className="text-gray-300 text-base md:text-lg leading-relaxed">
          Our customizations go deep. Polymer is applicant tracking software that can flex to fit your needs perfectly.
        </p>
      </div>

      {/* Center Image */}
      <div className="flex justify-center">
        <img
          src="https://www.polymer.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fbillboard-dark.9be5f776.png&w=1494&q=75"
          alt="Tailor your experience"
          className="w-full md:w-5/6 lg:w-[90%] max-h-[620px] rounded-lg object-cover"
        />
      </div>

      {/* Two Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        
        {/* Card 1 */}
        <div className="flex items-start gap-4 p-5 rounded-lg hover:bg-[#1A1A1A] transition-colors duration-300">
          <div className="bg-[#414141] p-2 rounded-md flex-shrink-0">
            <Moon size={28} color="white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold mb-1">Dark mode enabled</h2>
            <p className="text-gray-300 text-sm md:text-base leading-relaxed">
              With support for both light and dark themes, Polymer fits in perfectly with the rest of your productivity suite.
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="flex items-start gap-4 p-5 rounded-lg hover:bg-[#1A1A1A] transition-colors duration-300">
          <div className="bg-[#414141] p-2 rounded-md flex-shrink-0">
            <Terminal size={28} color="white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold mb-1">Jobs API included</h2>
            <p className="text-gray-300 text-sm md:text-base leading-relaxed">
              You can either use our ready-made job board or build your own front-end using our developer API.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default DarkSection;
