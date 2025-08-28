"use client";

import { SectionTitle } from "../SectionTitle";
import { PiStackSimple } from "react-icons/pi";
import { GoStack } from "react-icons/go";
import { PiStackPlusLight } from "react-icons/pi";
import { H2 } from "../HeadingStyle";
import { Button } from "../Button";
import { GoCheck } from "react-icons/go";

const data = [
  {
    id: 1,
    icon: PiStackSimple,
    category: "Basic",
    title: "Go with this plan",
    description:
      "Essential tools and features for starting your journey with ease.",
    price: "$480/month",
    features: [
      "Basic workflow automation",
      "Basic chatbot development",
      "60 content requests",
      "E-mail support",
      "1 consultation a month",
    ],
    action: "Go with this plan",
  },
  {
    id: 2,
    icon: GoStack,
    category: "Professional",
    title: "Go with this plan",
    description:
      "Advanced capabilities designed to meet growing business needs.",
    price: "$49/mo",
    features: [
      "Advance workflow automation",
      "Advance chatbot development",
      "150 content requests",
      "E-mail support",
      "2 consultations a month",
    ],
    action: "Go with this plan",
  },
  {
    id: 3,
    icon: PiStackPlusLight,
    category: "Enterprise",
    title: "Schedule a call",
    description:
      "Comprehensive solutions tailored for large-scale business success.",
    price: "Custom",
    features: [
      "Custom workflow automation",
      "Custom chatbot development",
      "Unlimited content requests",
      "24hr priority support",
      "Unlimited consultations a month",
    ],
    action: "Schedule a call",
  },
];

export const Plans = () => {
  return (
    <section className="container mx-auto my-32">
      <SectionTitle
        heading={"Plans"}
        paragraph={"Transparent pricing designed to fit your requirements."}
        title={"Flexible plans for growth"}
      />

      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 sm:gap-5 md:gap-7 lg:gap-9">
        {data.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              className="col-span-1 bg-[rgba(49,48,48,0.06)] border border-[rgba(255,255,255,0.1)] rounded-3xl sm:p-4 md:p-6 lg:p-8 text-white max-w-[553px] mx-auto"
            >
              <div className="flex items-center gap-2">
                <Icon className="text-4xl w-10 h-10 text-white mb-3 p-[6px]" />

                <p className="text-white text-base font-light mb-2">
                  <span>{item.category}</span>
                </p>
              </div>

              <H2
                className={"text-white/70 text-4xl mb-3"}
                nameH2={item.price}
              />

              <p className="text-base font-light mb-4">{item.description}</p>

              <Button className={"w-full"} text={item.action} />

              {/* Features List */}
              <div className="mb-4 space-y-2">
                {item.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <GoCheck className="text-white" />
                    <p className="text-base font-normal">{feature}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
