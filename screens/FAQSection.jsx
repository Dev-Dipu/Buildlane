"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "Do I get the same value as live mentorship?",
    a: "Yes. These are the full recordings from live sessions, unfiltered, direct, and to the point.",
  },
  {
    q: "Will I get access to you personally?",
    a: "No. These are recordings only. But every process and framework is explained step by step.",
  },
  {
    q: "How do I get access?",
    a: "You'll receive an access link via Email within 12–24 hours after payment.",
  },
  {
    q: "Is it lifetime access?",
    a: "Yes. One-time payment, lifetime access.",
  },
  {
    q: "Is there a limit on downloads?",
    a: "Yes. Only 100 people will get access to the recordings. Once it’s full, it’s gone.",
  },
  {
    q: "Do you offer refunds?",
    a: "No. Since these are digital recordings with instant access, no refunds are granted once the purchase is made.",
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full flex flex-col items-center justify-center py-20 px-6 font-inter bg-white">
      {/* Section Title */}
      <h2 className="text-2xl md:text-4xl font-semibold text-black text-center mb-12">
        Frequently Asked Questions
      </h2>

      {/* FAQ List */}
      <div className="w-full max-w-3xl space-y-6">
        {faqs.map((item, index) => (
          <div
            key={index}
            onClick={() => toggleFAQ(index)}
            className="cursor-pointer"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-[#0E0E0E] text-base md:text-lg font-semibold mb-1">
                  {item.q}
                </h3>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? "max-h-60" : "max-h-0"
                  }`}
                >
                  <p className="text-[#5A5A5A] text-sm md:text-base leading-tight mt-2">
                    {item.a}
                  </p>
                </div>
              </div>

              <div className="ml-4 shrink-0">
                <div className="w-6 h-6 rounded-full border-[1.5px] border-[#5B2EFF] flex items-center justify-center">
                  {openIndex === index ? (
                    <Minus className="w-3.5 h-3.5 text-[#5B2EFF]" />
                  ) : (
                    <Plus className="w-3.5 h-3.5 text-[#5B2EFF]" />
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQSection;
