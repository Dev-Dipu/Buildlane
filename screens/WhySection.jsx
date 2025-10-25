"use client";

import Image from "next/image";
import React from "react";

const features = [
  {
    title: "Set up your business systems, SOPs, and delivery process",
    desc: "Build a foundation that allows you to delegate, automate, and scale efficiently.",
    img: "/assets/system.png", // replace with your actual path
  },
  {
    title: "Transition from freelancer to profitable agency owner",
    desc: "Scale beyond trading hours for dollars with systems that grow your revenue.",
    img: "/assets/freelancer.png",
  },
  {
    title: "Get consistent, high-quality clients without relying on referrals",
    desc: "Build a steady stream of local clients through proper outreach and positioning strategies.",
    img: "/assets/clients.png",
  },
  {
    title: "Create offers that clients say ‘yes’ instantly",
    desc: "Package your services in a way that makes buying decisions easy and immediate.",
    img: "/assets/offers.png",
  },
  {
    title: "Build a content system that attracts inbound leads",
    desc: "Create content that positions you as an authority and brings clients to you.",
    img: "/assets/content.png",
  },
  {
    title: "Onboard and deliver clients like a professional",
    desc: "Streamline your process from first contact to project delivery in a proven workflow.",
    img: "/assets/onboard.png",
  },
];

const WhySection = () => {
  return (
    <section className="w-full flex flex-col items-center text-center py-20 px-6 font-inter">
      <h2 className="text-2xl md:text-4xl font-semibold text-black">
        Why choose Buildlane?
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl w-full my-12">
        {features.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center bg-white rounded-2xl shadow-sm hover:shadow-md transition-all p-6"
          >
            <h3 className="text-lg font-semibold leading-tight text-gray-900 mb-2 font-[poppins]">
              {item.title}
            </h3>
            <div className="w-44 h-44 relative mb-4">
              <Image
                src={item.img}
                alt={item.title}
                fill
                className="object-contain"
              />
            </div>
            <p className="text-gray-600 text-sm leading-tight">
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      <button
        className="mt-4 sm:mt-5 md:mt-6 text-white px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-3.5 rounded-lg shadow-md transition-all font-semibold text-lg sm:text-xl md:text-2xl lg:text-3xl cursor-pointer w-fit max-w-md sm:max-w-lg md:max-w-none md:w-auto font-[poppins]"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 50%, #3698EC 0%, #81C0FF 100%)",
        }}
      >
        Unlock Recording Modules
      </button>
    </section>
  );
};

export default WhySection;
