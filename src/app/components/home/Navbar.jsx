"use client";
import { useState } from "react";
import { Button } from "../Button";
import { H1 } from "../HeadingStyle";
import { OutlineButton } from "../OutlineButton";
import Marquee from "react-fast-marquee";
import { motion, AnimatePresence } from "framer-motion";

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const navData = [
  { id: 1, title: "Process" },
  { id: 2, title: "Services" },
  { id: 3, title: "Benefits" },
  { id: 4, title: "Plans" },
  { id: 5, title: "Contact" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="w-full fixed top-0 left-0 z-50">
        <div className="max-w-[1200px] mx-auto px-4 py-4">
          <div className="flex items-center justify-between h-[60px] px-6 bg-[#000000] border border-white/15 rounded-lg">
            <div className="flex items-center gap-1 md:gap-2 lg:gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24.714"
                height="25.25"
                fill="none"
                overflow="visible"
              >
                <path
                  d="M 12.857 6.563 C 12.857 10.187 9.979 13.125 6.429 13.125 L 0 13.125 L 0 6.563 C 0 2.938 2.878 0 6.429 0 C 9.979 0 12.857 2.938 12.857 6.563 Z M 12.857 19.688 C 12.857 16.063 15.735 13.125 19.286 13.125 L 25.714 13.125 L 25.714 19.688 C 25.714 23.312 22.836 26.25 19.286 26.25 C 15.735 26.25 12.857 23.312 12.857 19.688 Z M 0 19.688 C 0 23.312 2.878 26.25 6.429 26.25 L 12.857 26.25 L 12.857 19.688 C 12.857 16.063 9.979 13.125 6.429 13.125 C 2.878 13.125 0 16.063 0 19.688 Z M 25.714 6.563 C 25.714 2.938 22.836 0 19.286 0 L 12.857 0 L 12.857 6.563 C 12.857 10.187 15.735 13.125 19.286 13.125 C 22.836 13.125 25.714 10.187 25.714 6.563 Z"
                  fill="rgb(255, 255, 255)"
                />
              </svg>
              <h2 className="text-[20px] md:text-[24px] lg:text-[40px] font-medium text-white">
                Radison
              </h2>
            </div>

            <ul className="hidden md:flex items-center space-x-6 md:space-x-3">
              {navData.map((nav) => (
                <li key={nav.id}>
                  <a
                    href={`#${nav.title.toLowerCase()}`}
                    className="text-white text-base font-medium cursor-pointer transition-colors px-3 py-1 rounded-lg hover:bg-gray-900 scroll-mt-24"
                  >
                    {nav.title}
                  </a>
                </li>
              ))}
            </ul>

            <div className="hidden md:block">
              <Button
                className={
                  "md:text-[12px] md:px-2 md:py-2 lg:px-4 lg:py-3 lg:text-base"
                }
                text={"Get Started"}
              />
            </div>

            <div className="md:hidden">
              <button
                onClick={() => setOpen(!open)}
                className="text-white focus:outline-none text-2xl"
              >
                {open ? "✖" : "☰"}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="md:hidden mt-2 rounded-lg bg-[#000000] border border-white/15 px-6 py-4"
              >
                <ul className="flex flex-col space-y-4">
                  {navData.map((nav) => (
                    <li key={nav.id}>
                      <a
                        href={`#${nav.title.toLowerCase()}`}
                        onClick={() => setOpen(false)}
                        className="text-white text-base font-medium cursor-pointer transition-colors px-3 py-1 rounded-lg hover:bg-gray-900 scroll-mt-20"
                      >
                        {nav.title}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-4">
                  <Button text={"Get Started"} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      <motion.div
        className="pt-[80px] scroll-mt-[80px]"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* Banner Section */}
        <div className="max-w-[1200px] mx-auto text-center md:py-12 px-6">
          <motion.div variants={fadeUp}>
            <h2 className="inline-flex justify-center items-center gap-2 md:gap-3 lg:gap-4 text-white text-[12px] md:text-[14px] lg:text-base border border-white/15 py-[6px] md:py-[8px] lg:py-2 px-2 md:px-3 lg:px-4 w-fit rounded-lg bg-white/5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="25.714"
                height="26.25"
                fill="none"
                overflow="visible"
              >
                <path
                  d="M 12.857 6.563 C 12.857 10.187 9.979 13.125 6.429 13.125 L 0 13.125 L 0 6.563 C 0 2.938 2.878 0 6.429 0 C 9.979 0 12.857 2.938 12.857 6.563 Z M 12.857 19.688 C 12.857 16.063 15.735 13.125 19.286 13.125 L 25.714 13.125 L 25.714 19.688 C 25.714 23.312 22.836 26.25 19.286 26.25 C 15.735 26.25 12.857 23.312 12.857 19.688 Z M 0 19.688 C 0 23.312 2.878 26.25 6.429 26.25 L 12.857 26.25 L 12.857 19.688 C 12.857 16.063 9.979 13.125 6.429 13.125 C 2.878 13.125 0 16.063 0 19.688 Z M 25.714 6.563 C 25.714 2.938 22.836 0 19.286 0 L 12.857 0 L 12.857 6.563 C 12.857 10.187 15.735 13.125 19.286 13.125 C 22.836 13.125 25.714 10.187 25.714 6.563 Z"
                  fill="rgb(255, 255, 255)"
                />
              </svg>
              Radison - AI Automation Partner
            </h2>
          </motion.div>

          <motion.div variants={fadeUp}>
            <H1
              className="max-w-[380px] md:max-w-[640px] lg:max-w-[900px] mx-auto text-center my-6"
              nameH1={"Transforming workflows with AI powered automation"}
            />
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="max-w-[360px] md:max-w-[490px] lg:max-w-[500px] mx-auto text-base md:text-base lg:text-lg font-normal text-white/80"
          >
            Experience the future of business with intelligent, scalable
            automation solutions tailored to your needs
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex justify-center gap-6 my-8"
          >
            <Button text={"Our Service"} />
            <OutlineButton OutLine={"See Plans"} />
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="max-w-[360px] md:max-w-[460px] lg:max-w-[440px] mx-auto text-white mt-20"
          >
            <Marquee gradient={false} speed={50} pauseOnHover={true}>
              <h2 className="text-base md:text-lg lg:text-xl font-medium md:font-semibold lg:font-bold mr-8">
                MyComponent 1
              </h2>
              <h2 className="text-base md:text-lg lg:text-xl font-medium md:font-semibold lg:font-bold mr-8">
                MyComponent 2
              </h2>
              <h2 className="text-base md:text-lg lg:text-xl font-medium md:font-semibold lg:font-bold mr-8">
                MyComponent 3
              </h2>
              <h2 className="text-base md:text-lg lg:text-xl font-medium md:font-semibold lg:font-bold mr-8">
                MyComponent 4
              </h2>
            </Marquee>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
};
