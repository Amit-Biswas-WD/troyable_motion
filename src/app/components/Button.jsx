import { HiArrowUpRight } from "react-icons/hi2";

export const Button = ({ text, className }) => {
  return (
    <button className={`flex items-center gap-2 ${className}`}>
      {text}
      <span>
        <HiArrowUpRight />
      </span>
    </button>
  );
};
