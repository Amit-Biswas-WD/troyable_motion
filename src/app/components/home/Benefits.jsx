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
    <section id="benefits" className="scroll-mt-[80px] max-w-[1200px] lg:my-32 md:my-32 my-12 mx-auto px-7">
      <SectionTitle
        heading={"Benefits"}
        paragraph={"Discover the key benefits of partnering with us."}
        title={"Maximize efficiency and impact"}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 lg:gap-6">
        {data.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              className="col-span-1 rounded-3xl p-4 md:p-6 lg:p-8 text-white border border-[rgba(255,255,255,0.1)] bg-[radial-gradient(circle_at_top_right,_rgba(00,00,235,0.5),_rgba(49,48,48,0.06))]"
            >
              <div className="w-10 h-10 rounded-xl bg-white/[8%]">
                <Icon className="text-4xl w-10 h-10 text-white mb-3 p-[6px] mx-auto" />
              </div>
              <p className="text-xl md:text-2xl lg:text-2xl font-semibold my-4">
                {item.title}
              </p>
              <p className="text-base font-normal text-white/70 blur-[0.5px] max-w-[410px]">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
