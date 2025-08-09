import React from 'react'
import { LogIn, PenLine, Send, Share2 } from 'lucide-react';

function HiringInMinutes() {
  const cards = [
    {
      icon: <LogIn size={28} />,
      title: 'Sign up',
      text: "Polymer is an applicant tracking system that's simple to start and easy to master.",
    },
    {
      icon: <PenLine size={28} />,
      title: 'Create',
      text: "Create your first job post. All that's required is a title and description.",
    },
    {
      icon: <Send size={28} />,
      title: 'Publish',
      text: "Click publish to start your subscription and take your job post public.",
    },
    {
      icon: <Share2 size={28} />,
      title: 'Share',
      text: "Share your job post with the world and watch the applications come in.",
    },
  ];

  return (
    <section className="w-[96%] min-h-[90vh] bg-gradient-to-r from-[#FDDCD6] to-[#FBD7FE] rounded-md mt-4 py-12 sm:py-16 px-6 sm:px-12 flex flex-col items-start">
      
      {/* Heading */}
      <div className="max-w-4xl text-left space-y-4">
        <h1 className="text-2xl sm:text-4xl font-bold text-black leading-snug">
          Get to hiring in minutes
        </h1>
        <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
          No annoying sales calls. No jumping through hoops. Polymer <br /> is designed 
          for quick setup with minimal configuration.
        </p>
      </div>

      {/* Cards */}
      <div className="w-full max-w-6xl mx-auto flex flex-wrap justify-around gap-8 mt-12">
        {cards.map((card, i) => (
          <div
            key={i}
            className="flex flex-col items-start gap-5 bg-transparent rounded-lg w-full sm:w-[220px] text-left"
          >
            {/* Icon */}
            <div className="p-4 bg-white rounded-lg shadow-sm">
              {card.icon}
            </div>

            {/* Title */}
            <h2 className="text-lg font-semibold">{card.title}</h2>

            {/* Text */}
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
              {card.text}
            </p>

            {/* Only First Card Has Button */}
            {i === 0 && (
              <button className="mt-auto py-2 px-4 text-sm font-medium text-black rounded-md bg-[#DFC1B3] hover:bg-[#cfa895] transition">
                Get Started Free
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default HiringInMinutes;
