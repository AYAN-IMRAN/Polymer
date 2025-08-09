import React from "react";
import { Check  } from "lucide-react";

function LeftToRightSection() {
  const features = [
    "Flexible applicant tracking",
    "Customizable workflows",
    "Rich candidate profiles",
    "Built-in candidate messaging",
    "Bulk messaging",
    "Message templates",
    "Shared notes & documentation",
  ];

  return (
    <section className="w-[96%] bg-[#F4F4F4] py-18 px-10  md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        
        {/* Left Image */}
        <div className="w-full md:w-1/2">
          <img
            src="https://www.polymer.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fchat-feature.6216d26a.png&w=1494&q=75"
            alt="Hiring workflow"
            className="w-full h-auto object-contain rounded-lg shadow-md"
          />
        </div>

        {/* Right Content */}
        <div className="w-full md:w-1/2">
          <h1 className="text-3xl md:text-4xl font-bold text-black mb-4">
            Manage the entire <br /> hiring workflow
          </h1>
          <p className="text-gray-700 mb-8 leading-relaxed">
            Polymer's built with productivity at heart and is loaded with features 
            to help you hire more effectively. It's quick to learn, fast to navigate, 
            and empowering to use.
          </p>

          <ul className="space-y-4">
            {features.map((feature, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-1 flex-shrink-0 w-6 h-4 rounded-full flex items-center justify-center text-black leading-0">
                  <Check  size={20} />
                </span>
                <span className="text-gray-700">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default LeftToRightSection;


