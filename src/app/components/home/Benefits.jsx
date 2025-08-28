import {
  HiCheck,
  HiMiniArrowTrendingDown,
  HiMiniArrowTrendingUp,
} from "react-icons/hi2";
import { SectionTitle } from "../SectionTitle";

const data = [
  {
    id: 1,
    icon: HiMiniArrowTrendingDown,
    title: "Cost reduction",
    description:
      "Optimize business processes and streamline operations to significantly minimize costs and maximize overall efficiency.",
  },
  {
    id: 2,
    icon: HiCheck,
    title: "Improved outcomes",
    description:
      "Leverage powerful data-driven insights and innovative strategies to enhance business performance and achieve superior outcomes.",
  },
  {
    id: 3,
    icon: HiMiniArrowTrendingUp,
    title: "Increased productivity",
    description:
      "Enhance group performance and output by automating redundant tasks, refining processes, and speeding up business functions.",
  },
];

export const Benefits = () => {
  return (
    <section className="container mx-auto sm:px-7 md:px-8 lg:px-10">
      <SectionTitle
        heading={"Benefits"}
        paragraph={"Discover the key benefits of partnering with us."}
        title={"Maximize efficiency and impact"}
      />
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 sm:gap-5 md:gap-7 lg:gap-9">
        {data.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              className={`
                col-span-1 bg-white/4 border border-[rgba(255,255,255,0.1)] rounded-3xl sm:p-4 md:p-6 lg:p-8 text-white
                ${index === 2 ? "md:col-span-2 lg:col-span-1" : ""}
              `}
            >
              <div className="w-10 h-10 rounded-xl bg-white/[8%]">
                <Icon className="text-4xl w-10 h-10 text-white mb-3 p-[6px] mx-auto" />
              </div>
              <p className="text-xl sm:text-2xl md:text-2xl font-semibold my-4">
                {item.title}
              </p>
              <p
                className={`text-base font-normal text-white/70 blur-[0.5px] ${
                  index === 2 ? "max-w-full" : "max-w-[410px]"
                }`}
              >
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
