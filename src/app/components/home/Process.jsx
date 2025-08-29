import Image from "next/image";
import { SectionTitle } from "../SectionTitle";

const data = [
  {
    id: 1,
    title: "Discovery & Analysis",
    description:
      "We dive deep into your needs, exploring ideas and defining strategies for long-term success.",
    image: "/image/process/1.jpg",
  },
  {
    id: 2,
    title: "Development & Test",
    description:
      "We craft tailored solutions for your goals and rigorously test them for top-notch reliability.",
    image: "/image/process/2.jpg",
  },
  {
    id: 3,
    title: "Launch & Maintain",
    description:
      "We deploy your solution seamlessly and ensure its continued performance with ongoing care.",
    image: "/image/process/3.jpg",
  },
];

export const Process = () => {
  return (
    <section
      id="process"
      className="scroll-mt-[80px] max-w-[1200px] mx-auto lg:my-32 md:my-32 my-12 px-4 sm:px-0 md:p-0 lg:p-0"
    >
      <SectionTitle
        heading={"Process"}
        paragraph={"A simple, effective approach to deliver excellence."}
        title={"Your path to excellence"}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 lg:gap-6">
        {data.map((data) => (
          <div
            key={data.id}
            className="col-span-1 text-white p-4 md:p-5 lg:p-6 bg-white/4 border border-[rgba(255,255,255,0.1)] rounded-xl"
          >
            <div className="relative w-full h-[180px] rounded-lg mb-4 overflow-hidden">
              <Image
                src={data.image}
                alt="Not Found"
                fill
                className="object-cover"
              />
            </div>
            <div className="">
              <p className="text-[22px] font-normal mb-2 text-white">
                {data.title}
              </p>
              <p className="text-base font-normal text-white/70 blur-[0.5px]">
                {data.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
