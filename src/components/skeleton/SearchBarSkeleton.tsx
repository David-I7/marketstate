import React from "react";
import { MdOutlineSearch, MdSearch } from "react-icons/md";

const SearchBarSkeleton = () => {
  return (
    <>
      <div className="hidden sm:flex items-center justify-center flex-1 px-4">
        <div
          className="sm:flex max-w-[600px] w-full font-body-s gap-1 text-on-surface-body-varient-lowest rounded-full pl-3 pr-1 cursor-text bg-surface-container-lowest items-center 
                  h-10 shadow-search border border-outline-varient"
        >
          <MdSearch className="text-on-surface-body-varient-low" size={18} />
          Search coin...
        </div>
      </div>
      <div className="flex-1 flex justify-end">
        <button
          className={`grid sm:hidden h-10 w-10 rounded-full place-content-center hover:brightness-85 bg-surface`}
        >
          <MdOutlineSearch size={24} />
        </button>
      </div>
    </>
  );
};

export default SearchBarSkeleton;
