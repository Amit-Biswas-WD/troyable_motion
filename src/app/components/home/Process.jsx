import Image from "next/image";
import { SectionTitle } from "../SectionTitle";

const data = [
  {
    id: 1,
    title: "Discovery & Analysis",
    description:
      "We dive deep into your needs, exploring ideas and defining strategies for long-term success.",
    image: "/assets/images/discovery-analysis.png",
  },
  {
    id: 2,
    title: "Development & Test",
    description:
      "We craft tailored solutions for your goals and rigorously test them for top-notch reliability.",
    image: "/assets/images/development-test.png",
  },
  {
    id: 3,
    title: "Launch & Maintain",
    description:
      "We deploy your solution seamlessly and ensure its continued performance with ongoing care.",
    image: "/assets/images/launch-maintain.png",
  },
];

export const Process = () => {
  return (
    <section className="max-w-[1200px] mx-auto my-32 sm:px-7 md:px-8 lg:px-10">
      <SectionTitle
        heading={"Process"}
        paragraph={"A simple, effective approach to deliver excellence."}
        title={"Your path to excellence"}
      />
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 sm:gap-4 md:gap-5 lg:gap-6">
        {data.map((data) => (
          <div
            key={data.id}
            className="col-span-1 text-white sm:p-4 md:p-5 lg:p-6 bg-white/4 border border-[rgba(255,255,255,0.1)] rounded-xl"
          >
            <Image width={100} height={50} alt="Not Found" src={data.image} />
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
