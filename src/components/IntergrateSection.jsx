import React from "react";

const integrations = [
  {
    name: "X Hiring",
    img: "https://www.polymer.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fx.c228e381.png&w=1494&q=75",
    desc: "Post your jobs for free to X's platform and organically reach millions of relevant candidates. Verified Organizations can also promote their jobs on their X profiles."
  },
  {
    name: "LinkedIn",
    img: "https://www.polymer.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Flinkedin.eb0de0f1.png&w=1494&q=75",
    desc: "Post jobs to LinkedIn Limited Listings making them visible to candidates that are searching for jobs on LinkedIn or viewing your company’s LinkedIn page."
  },
  {
    name: "Webflow CMS",
    img: "https://www.polymer.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fwebflow.26af3334.png&w=1494&q=75",
    desc: "Build a custom job board in Webflow that displays your jobs from Polymer. As you create, edit, and remove jobs, your Webflow job board will stay in sync."
  },
  {
    name: "Zapier",
    img: "https://www.polymer.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fzapier.d5e8acfe.png&w=1494&q=75",
    desc: "Easily build workflow automations across 5,000+ apps and have them triggered by hiring events in Polymer."
  },
  {
    name: "We Work Remotely",
    img: "https://www.polymer.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fwwr.b9d189d2.png&w=1494&q=75",
    desc: "With just a click, you can display a job post to We Work Remotely's audience of 2.5 million remote job seekers."
  },
  {
    name: "Discord",
    img: "https://www.polymer.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fdiscord.2f05c2ed.png&w=1494&q=75",
    desc: "Send a message to a selected channel within your organization's Discord server whenever a new job application is received."
  },
  {
    name: "Google Jobs",
    img: "https://www.polymer.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fgoogle.dd620d10.png&w=1494&q=75",
    desc: "Have your job posts appear in Google Jobs. When people search for jobs at your company, your posts will display in a specialized jobs widget."
  },
  {
    name: "Slack",
    img: "https://www.polymer.co/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fslack.ef083efc.png&w=1494&q=75",
    desc: "Automatically notify a channel within your organization's Slack workspace whenever a new job application is received."
  }
];

function IntegrateSection() {
  return (
    <section className="w-[96%] bg-[#F4F4F4] py-16 px-8 md:px-16 rounded-md">
      <div className="max-w-6xl mx-auto text-center space-y-4">
        <h1 className="text-black text-3xl md:text-4xl font-bold">
          Integrate with the best
        </h1>
        <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto">
          Polymer's applicant tracking system has powerful integrations, letting you easily leverage other leading-edge companies and services.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {integrations.map((item, index) => (
          <div
            key={index}
            className="flex flex-col bg-transparent rounded-lg p-6"
          >
            <img
              src={item.img}
              alt={item.name}
              className="h-24 w-full object-cover mb-4 rounded-md"
            />
            <h2 className="text-lg font-semibold mb-2">{item.name}</h2>
            <p className="text-gray-600 text-sm flex-grow leading-relaxed">
              {item.desc}
            </p>
            <button className="mt-4 py-1.5 px-4 text-sm font-medium text-black rounded-md bg-[#D6D6D6] hover:bg-[#c7c6c6] transition self-start">
              Learn More
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default IntegrateSection;
