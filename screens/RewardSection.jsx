"use client";

import Image from "next/image";
import React from "react";

const rewards = [
  {
    title: "A all-expenses-paid Bali retreat",
    img: "/assets/bali.png", // replace with your actual image path
  },
  {
    title: "Chance to win an iPad",
    img: "/assets/ipad.png",
  },
  {
    title: "Full content kit",
    img: "/assets/kit.png",
  },
];

const RewardSection = () => {
  return (
    <section className="w-full flex flex-col items-center text-center py-20 px-6 font-inter">
      {/* Section Heading */}
      <h2 className="text-2xl md:text-4xl font-semibold text-black">
        Reward system
      </h2>

      <p className="text-gray-600 leading-none mt-10 text-sm md:text-base">
        Launch your business, hit $2K, and get rewarded for taking action
      </p>
      <p className="text-[#3D7BFF] font-medium underline underline-offset-2">
          *terms & conditions
        </p>

      {/* Rewards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 max-w-5xl w-full">
        {rewards.map((reward, index) => (
          <div
            key={index}
            className="flex flex-col items-center bg-white rounded-2xl shadow-sm hover:shadow-md transition-all p-6"
          >
            <div className="w-48 h-32 relative mb-4">
              <Image
                src={reward.img}
                alt={reward.title}
                fill
                className="object-contain"
              />
            </div>
            <h3 className="text-black text-sm font-semibold">
              {reward.title}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RewardSection;
