import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const navBtn =
  "group grid size-10 cursor-pointer place-content-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition-all duration-200 enabled:hover:-translate-y-0.5 enabled:hover:border-bgPrimary enabled:hover:text-bgPrimary enabled:hover:shadow-md enabled:active:translate-y-0 enabled:active:scale-95 focus-visible:ring-4 focus-visible:ring-purple-200 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40";

const Pagination = ({ setCurrent, current, totalPage }) => {
  return (
    <nav
      aria-label="Pagination"
      className="mt-6 flex items-center justify-center gap-3"
    >
      <button
        type="button"
        aria-label="Previous page"
        className={navBtn}
        onClick={() => setCurrent((prev) => prev - 1)}
        disabled={current <= 1}
      >
        <ChevronLeft className="size-5 transition-transform duration-200 group-enabled:group-hover:-translate-x-0.5" />
      </button>

      <span
        aria-current="page"
        className="bg-bgPrimary grid size-10 place-content-center rounded-full text-base font-semibold text-white shadow-md shadow-purple-300/50"
      >
        {current}
      </span>

      <button
        type="button"
        aria-label="Next page"
        className={navBtn}
        onClick={() => setCurrent((prev) => prev + 1)}
        disabled={current >= totalPage}
      >
        <ChevronRight className="size-5 transition-transform duration-200 group-enabled:group-hover:translate-x-0.5" />
      </button>
    </nav>
  );
};

export default Pagination;
