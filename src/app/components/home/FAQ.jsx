"use client";
import { useState } from "react";
import { SectionTitle } from "../SectionTitle";

const faqs = [
  {
    question: "What are AI development services?",
    answer:
      "At their core, Artificial Intelligence (AI) development services revolve around designing and tailoring artificial intelligence solutions to meet specific business needs. It's akin to architects and builders coming together; while the fundamental principles remain consistent, the final outcome is custom-built to fit an individual's requirements. So, when we discuss AI development, we're delving into specialized domains—like machine learning, natural language processing, or computer vision—each designed to address unique challenges in analytics, communication, or data interpretation.",
  },
  {
    question: "What types of processes can be automated using AI?",
    answer:
      "AI can automate a wide range of tasks, from data entry and customer support to decision-making and workflow optimization. We tailor solutions based on your business needs, whether it's automating routine operations or more complex tasks.",
  },
  {
    question: "Will AI automation disrupt my current operations?",
    answer:
      "We aim to minimize any disruption to your business. Our team works closely with you to ensure the integration is seamless, and we handle the entire process, including testing and troubleshooting, to avoid downtime.",
  },
  {
    question: "How much does AI automation cost?",
    answer:
      "The cost depends on the complexity of the solution and the scope of automation required. We offer flexible pricing options tailored to your business needs, which will be discussed during the initial consultation.",
  },
];

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="container mx-auto">
      <div className="mx-auto px-4 max-w-[950px]">
        <SectionTitle
          heading={"FAQs"}
          paragraph={"FAQs designed to provide the information you need."}
          title={"We’re here to help"}
        />

        {/* Accordion */}
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white/[8%] px-6 py-4 rounded-[15px]">
              <button
                onClick={() => toggleFAQ(index)}
                className="flex justify-between items-center w-full text-left text-white text-lg font-medium focus:outline-none"
              >
                {faq.question}
                <svg
                  className={`w-5 h-5 transition-transform duration-300 ${
                    openIndex === index
                      ? "rotate-180 text-gray-500"
                      : "text-gray-500"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {openIndex === index && (
                <p className="mt-3 text-gray-400 text-base leading-relaxed">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
