"use client";

import React from "react";

const HeroSection = () => {
  return (
    <section className="w-full min-h-screen flex flex-col items-center justify-center text-center gap-4 sm:gap-6 md:gap-8 py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 font-inter">
      <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[56px] font-bold text-black max-w-5xl leading-tight px-2">
        Learn how to exactly run a 7-Figure{" "}
        <span className="block sm:inline">Web Design Agency from Scratch</span>
      </h1>

      <p className="text-gray-600 mt-2 sm:mt-3 md:mt-4 max-w-3xl text-sm sm:text-base md:text-lg lg:text-xl px-2">
        You don't need another YouTube tutorial or re-spun strategy. You need a
        proven system that shows you exactly how to build a real web design
        business, get consistent clients, and grow with confidence.
      </p>

      <div className="mt-3 sm:mt-4 md:mt-5 bg-[#FEF3F2] px-4 sm:px-5 py-2 sm:py-2.5 rounded-full max-w-full mx-4">
        <p className="text-[#D92D20] text-xs sm:text-sm md:text-base lg:text-lg font-medium flex items-center justify-center gap-2 flex-wrap">
          <span className="w-2 h-2 rounded-full bg-red-500 shrink-0"></span>
          <span className="text-center">Mentorship slots are full for the next 6 months!</span>
        </p>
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

      <div className="flex items-center justify-center gap-2 mt-2 sm:mt-3 px-4">
        <div
          className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full shrink-0"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 50%, #1BCD67 0%, #59FF9B 100%)",
            boxShadow: "0px 0.96px 4.32px 0px #00D4585C",
          }}
        ></div>
        <p className="text-gray-700 text-sm sm:text-base md:text-lg lg:text-xl text-center">
          Approved by Top Agency owners
        </p>
      </div>
    </section>
  );
};

export default HeroSection;