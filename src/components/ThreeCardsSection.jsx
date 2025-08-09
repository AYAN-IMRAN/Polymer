import React from 'react';
import { PanelLeft, User, Cable } from 'lucide-react';

function ThreeCardsSection() {
  const cards = [
    {
      icon: <PanelLeft size={28} />,
      title: 'Instant job board',
      text: "You'll have a branded job board as a centralized place to display all the open positions at your organization.",
    },
    {
      icon: <User size={28} />,
      title: 'Candidate relationship management',
      text: "As they apply, new candidates automatically show up in the Polymer applicant tracking system for efficient review and management.",
    },
    {
      icon: <Cable size={28} />,
      title: 'Team collaboration',
      text: "Hiring is a team sport and Polymer is set up to support it. With no limit on your user-count, you can invite all the help you need.",
    },
  ];

  return (
    <section className="w-[96%] min-h-[90vh] bg-gradient-to-r from-[#FBD7FE] to-[#FDDCD6] rounded-md mt-4 py-16 px-6 flex flex-col">
      {/* Heading */}
      <h1 className="text-3xl sm:text-4xl font-bold text-black mb-14 sm:mb-20 sm:ml-8 leading-snug">
        Everything you need <br className="hidden sm:block" /> to grow your team
      </h1>

      {/* Cards */}
      <div className="w-full max-w-6xl mx-auto flex flex-wrap justify-around gap-10">
        {cards.map((card, i) => (
          <div
            key={i}
            className="flex flex-col items-start sm:items-center gap-5 bg-transparent rounded-lg w-full sm:w-[300px] text-left sm:text-center"
          >
            {/* Icon */}
            <div className="p-4 bg-white rounded-lg shadow-sm">
              {card.icon}
            </div>

            {/* Title */}
            <h2 className="text-lg font-semibold">{card.title}</h2>

            {/* Text */}
            <p className="text-gray-600 leading-relaxed">{card.text}</p>

            {/* Button */}
            <button className="mt-auto py-2 px-5 text-sm font-medium text-black rounded-md bg-[#DDBDDC] hover:bg-[#cba8ca] transition">
              Learn More
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ThreeCardsSection;
