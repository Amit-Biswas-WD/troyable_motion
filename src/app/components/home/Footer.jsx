import React from "react";
import { CiLinkedin } from "react-icons/ci";
import { RiTwitterXFill } from "react-icons/ri";
import { FaInstagram } from "react-icons/fa";
import { CiFacebook } from "react-icons/ci";
import { FaThreads } from "react-icons/fa6";

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-r lg:h-96 from-[#0a0a0a] via-[#1a0f24] to-[#0a0a0a] text-gray-300 py-10 p-2 sm:p-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-10 pt-6">
        {/* Left Section */}
        <div className="text-center lg:text-left lg:mr-96">
          <h2 className="text-2xl font-bold flex justify-center lg:justify-start text-white items-center gap-2">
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
            Radison
          </h2>
          <p className="mt-3 text-lg">
            Your trusted partner in AI solutions, creating smarter systems for
            smarter businesses.
          </p>

          {/* Social Icons */}
          <div className="flex gap-2 mt-4 flex-wrap justify-center lg:justify-start">
            <button className="text-2xl cursor-pointer bg-[#FFFFFF0F] rounded-lg p-2 text-[#FFFFFF]">
              <CiLinkedin />
            </button> 
            <button className="text-2xl cursor-pointer bg-[#FFFFFF0F] rounded-lg p-2 text-[#FFFFFF]">
              <RiTwitterXFill />
            </button>
            <button className="text-2xl cursor-pointer bg-[#FFFFFF0F] rounded-lg p-2 text-[#FFFFFF]">
              <FaInstagram />
            </button>
            <button className="text-2xl cursor-pointer bg-[#FFFFFF0F] rounded-lg p-2 text-[#FFFFFF]">
              <CiFacebook />
            </button>
            <button className="text-2xl cursor-pointer bg-[#FFFFFF0F] rounded-lg p-2 text-[#FFFFFF]">
              <FaThreads />
            </button>
          </div>
        </div>

        {/* Middle Section */}
        <div className="flex flex-col sm:flex-row max-w-[1380px] gap-12 lg:mr-44">
          <div>
            <h3 className="font-semibold text-white">Sections</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white">
                  Process
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Services
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Benefits
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Plans
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-white">Pages</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Coming soon
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  404
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-10 border-t border-gray-700 pt-6 flex flex-col md:flex-row items-center justify-between text-center md:text-left text-xl text-[#FFFFFFB3] gap-3 px-6">
        <div>Use template</div>
        <div>
          Visioned and Crafted by{" "}
          <span className="text-[#FFFFFF]">Kanishk Dubey</span>
        </div>
        <div>© All right reserved</div>
      </div>
    </footer>
  );
};
