import React from 'react';
import { Flag } from 'lucide-react';

function ShortCard() {
  return (
    <section className="w-[96%] bg-[#F4F4F4] rounded-md py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12">
        
        {/* Left Content */}
        <div className="w-full md:w-1/2 flex flex-col md:flex-row items-center md:items-start gap-6">
          <div className="p-4 bg-white rounded-lg shadow-sm flex items-center justify-center">
            <Flag className="text-black w-6 h-6" />
          </div>
          <p className="text-gray-700 leading-relaxed max-w-lg text-center md:text-left">
            You'll have <span className="text-black font-bold">unlimited</span> time to explore Polymer and a <span className="text-black font-bold">14-day free trial</span> when you publish your first job.
          </p>
        </div>

        {/* Right Button */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
          <button className="py-3 px-6 bg-black text-white rounded-md font-medium hover:bg-gray-800 transition">
            Sign up free
          </button>
        </div>
      </div>
    </section>
  );
}

export default ShortCard;
