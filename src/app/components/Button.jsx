import { HiArrowUpRight } from "react-icons/hi2";

export const Button = ({ text, className }) => {
  return (
    <button className={`flex items-center gap-2  px-4 py-3 rounded-lg text-white font-medium bg-[#512FEB]  ${className}`}>
      {text}
      <span>
        <HiArrowUpRight />
      </span>
    </button>
  );
};
