import { Users } from "lucide-react";
import React from "react";

const Header = ({ openDialog }) => {
  return (
    <header className="flex w-full items-center justify-between gap-[12px] rounded-[16px] bg-[#2B2D42] px-[16px] py-[14px] shadow-sm sm:px-[24px] sm:py-[16px]">
      {/* Left side */}
      <div className="flex min-w-0 items-center gap-[10px] sm:gap-[12px]">
        <Users
          className="shrink-0 text-white transition-transform duration-200 hover:scale-110"
          size={24}
          strokeWidth={2.2}
        />
        <h1 className="truncate text-[18px] font-semibold text-white sm:text-[20px] md:text-[24px]">
          People Directory
        </h1>
      </div>

      {/* Right side */}
      <button
        onClick={openDialog}
        className="flex shrink-0 cursor-pointer items-center gap-[6px] rounded-[12px] bg-[#7B5CFA] px-[14px] py-[8px] text-[14px] font-medium text-white shadow-sm transition duration-200 hover:-translate-y-[1px] hover:bg-[#6A4DE0] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B5CFA] active:translate-y-0 active:scale-95 active:bg-[#5A3FC7] sm:px-[20px] sm:py-[10px] sm:text-[15px]"
      >
        + Add Person
      </button>
    </header>
  );
};

export default Header;
