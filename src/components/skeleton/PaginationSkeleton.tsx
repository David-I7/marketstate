import React from "react";
import { MdChevronLeft } from "react-icons/md";
import { MdChevronRight } from "react-icons/md";
const PaginationSkeleton = () => {
  return (
    <div className="flex flex-wrap [@media(min-width:340px)]:justify-between [@media(min-width:340px)]:gap-0 gap-2 justify-center lg:flex-nowrap mt-4 mx-3 md:mx-6 [@media(min-width:1416px)]:mx-0">
      <div className="min-w-full pb-2 flex justify-center lg:min-w-[auto] lg:pb-0">
        <div className="inline-flex items-center gap-2">
          <div className=" min-w-8 max-h-8 min-h-8 grid place-content-center ">
            <MdChevronLeft size={24} />
          </div>
          <div className="bg-surface-container-low rounded min-w-8 max-h-8 min-h-8 "></div>
          <div className="bg-surface-container-low rounded min-w-8 max-h-8 min-h-8 "></div>
          <div className="bg-surface-container-low rounded min-w-8 max-h-8 min-h-8 "></div>
          <div className=" min-w-8 max-h-8 min-h-8 grid place-content-center ">
            <MdChevronRight size={24} />
          </div>
        </div>
      </div>
      <div className='lg:order-first w-32 pl-4 h-8 flex items-center after:content-[""] after:h-4 after:w-full after:bg-surface-container-low after:rounded-lg'></div>
      <div
        className="w-48 h-8 flex gap-2 items-center pr-4 
      before:h-4 before:flex-1 before:bg-surface-container-low before:rounded-lg
      after:h-8 after:w-12 after:bg-surface-container-low after:rounded-lg"
      ></div>
    </div>
  );
};

export default PaginationSkeleton;
