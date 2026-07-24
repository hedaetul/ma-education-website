"use client";

import { useState } from "react";

const faqs = [
  {
    question: "What services does MA Education offer?",
    answer:
      "We offer university admission guidance, visa processing, career counseling, language preparation, and pre-departure support.",
  },
  {
    question: "How do I get a free consultation?",
    answer:
      "You can book a free consultation by contacting us through our website or visiting our office.",
  },
  {
    question: "Which countries can I study in?",
    answer:
      "We help students study in the USA, Australia, Canada, UK, Malaysia, and more.",
  },
  {
    question: "What is the visa success rate?",
    answer:
      "Our visa success rate is 95%, thanks to our experienced counselors and thorough preparation.",
  },
  {
    question: "Do you help with scholarships?",
    answer:
      "Yes, we provide guidance on scholarship opportunities and application processes.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="container mx-auto px-4 py-16">
      <span className="mb-2 block text-center text-xs uppercase tracking-widest text-gray-500 md:text-sm">
        &#9642; Learn more from our FAQ's
      </span>
      <h2 className="mb-12 text-center text-3xl font-bold text-black md:text-5xl">
        FAQ
      </h2>
      <div className="mx-auto flex max-w-2xl flex-col gap-6">
        {faqs.map((faq, i) => (
          <div
            key={faq.question}
            className="flex cursor-pointer items-center justify-between rounded-xl bg-[#F7F7F7] px-6 py-5 transition hover:shadow-md"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <div className="flex-1">
              <div className="text-base font-medium text-black">
                {faq.question}
              </div>
              {open === i && (
                <div className="animate-fade-in mt-3 text-sm text-gray-600">
                  {faq.answer}
                </div>
              )}
            </div>
            <div className="ml-4 flex items-center justify-center">
              <span
                className={`inline-block flex h-7 w-7 items-center justify-center rounded-lg border border-gray-300 bg-white text-2xl font-bold text-gray-700 transition-transform duration-200 ${
                  open === i ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </div>
          </div>
        ))}
      </div>
      <style jsx>{`
        .animate-fade-in {
          animation: fadeIn 0.3s;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
