import Image from "next/image";
import { SectionTitle } from "../SectionTitle";

const data = [
  {
    title: "Business Chatbot",
    description:
      "Enhance customer interactions by automating responses with intelligent chatbots, providing seamless service.",
    image: "/images/chatbot.png",
  },
  {
    title: "Content Creation",
    description:
      "Effortlessly generate high-quality, engaging content tailored to your audience using AI-powered tools.",
    image: "/images/content_creation.png",
  },
  {
    title: "Lead Generation",
    description:
      "Strengthen your sales pipeline by identifying, targeting, and attracting high-quality prospects with precision.",
    image: "/images/lead_generation.png",
  },
  {
    title: "Data Insights",
    description:
      "Extract actionable insights from complex data sets to drive informed decisions and accelerate business growth.",
    image: "/images/data_insights.png",
  },
  {
    title: "AI Consulting",
    description:
      "Work with our experts to develop personalized AI strategies that streamline operations and deliver impactful results.",
    image: "/images/ai_consulting.png",
  },
];

export const Services = () => {
  return (
    <section className="container mx-auto my-32">
      <SectionTitle
        heading="Services"
        paragraph="Tailored solutions to streamline, innovate, and grow."
        title="Innovative services for growth"
      />

      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 sm:gap-5 md:gap-7 lg:gap-9 auto-rows-auto">
        {/* First row: first 2 cards */}
        {data.slice(0, 2).map((item, index) => (
          <div
            key={index}
            className="bg-[rgba(49,48,48,0.06)] border border-[rgba(255,255,255,0.1)] rounded-xl text-white p-6 flex flex-col"
          >
            <div className="w-full flex justify-center sm:justify-start mb-4">
              <Image
                src={item.image}
                alt={item.title}
                width={150}
                height={80}
                className="w-32 h-16 sm:w-36 sm:h-20 md:w-40 md:h-24 object-contain"
              />
            </div>
            <p className="text-xl sm:text-2xl md:text-2xl font-semibold mb-2">
              {item.title}
            </p>
            <p className="text-sm sm:text-base md:text-base text-white/70">
              {item.description}
            </p>
          </div>
        ))}

        {/* Second row: third card full width on md */}
        <div className="md:col-span-2 lg:col-span-1 bg-[rgba(49,48,48,0.06)] border border-[rgba(255,255,255,0.1)] rounded-xl p-6 flex flex-col text-white">
          <div className="bg-[rgba(49,48,48,0.06)] w-full flex justify-center sm:justify-start mb-4">
            <Image
              src={data[2].image}
              alt={data[2].title}
              width={150}
              height={80}
              className="w-32 h-16 sm:w-36 sm:h-20 md:w-40 md:h-24 object-contain"
            />
          </div>
          <p className="text-xl sm:text-2xl md:text-2xl font-semibold mb-2">
            {data[2].title}
          </p>
          <p className="text-sm sm:text-base md:text-base text-white/70">
            {data[2].description}
          </p>
        </div>

        {/* Third row: last 2 cards */}
        <div className="md:col-span-2 lg:col-span-3 flex flex-col md:flex-row lg:flex-row sm:gap-5 md:gap-7 lg:gap-9">
          {data.slice(3).map((item, index) => (
            <div
              key={index + 3}
              className="bg-[rgba(49,48,48,0.06)] border border-[rgba(255,255,255,0.1)] flex-1 rounded-xl p-6 flex flex-col text-white"
            >
              <div className="w-full flex justify-center sm:justify-start mb-4">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={150}
                  height={80}
                  className="w-32 h-16 sm:w-36 sm:h-20 md:w-40 md:h-24 object-contain"
                />
              </div>
              <p className="text-xl sm:text-2xl md:text-2xl font-semibold mb-2">
                {item.title}
              </p>
              <p className="text-sm sm:text-base md:text-base text-white/70">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
