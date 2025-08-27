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
    <section className="container mx-auto my-32">
      <SectionTitle
        heading={"Process"}
        paragraph={"A simple, effective approach to deliver excellence."}
        title={"Your path to excellence"}
      />
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 sm:gap-3 md:gap-4 lg:gap-5 mt-8">
        {data.map((data) => (
          <div key={data.id} className="col-span-1 text-white sm:p-4 md:p-5 lg:p-6 bg-[rgba(49,48,48,0.06)] border border-[rgba(255,255,255,0.1)] rounded-xl">
            <Image width={100} height={50} alt="Not Found" src={data.image} />
            <div className="">
              <p className="text-white text-2xl font-normal">{data.title}</p>
              <p className="text-base font-normal text-white/70">{data.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
