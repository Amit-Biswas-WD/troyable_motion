import { Button } from "../Button";
import { H3 } from "../HeadingStyle";

const navData = [
  { id: 1, title: "Process" },
  { id: 2, title: "Services" },
  { id: 3, title: "Benefits" },
  { id: 4, title: "Plans" },
  { id: 5, title: "Contact" },
];

export const Navbar = () => {
  return (
    <div className="container mx-auto w-full h-[60px] flex items-center justify-between my-4 bg-black px-6 py-4 rounded-lg">
      {/* Logo + Title */}
      <div className="flex items-center gap-3">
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
          ></path>
        </svg>
        <H3 className="text-xl font-normal text-white" nameH3={"Radison"} />
      </div>

      {/* Nav Links */}
      <div>
        <ul className="flex items-center space-x-6">
          {navData.map((nav) => (
            <li
              className="text-white text-sm font-normal hover:text-gray-400 cursor-pointer transition-colors"
              key={nav.id}
            >
              {nav.title}
            </li>
          ))}
        </ul>
      </div>

      {/* Button */}
      <div>
        <Button className={`bg-white text-black px-4 py-2 rounded-md hover:bg-gray-200`} text={"Get Started"} />
      </div>
    </div>
  );
};
