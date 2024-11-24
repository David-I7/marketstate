import React from "react";

const GlobalMetadataSkeleton = () => {
  return (
    <section className="overflow-y-auto flex items-center h-12 md:ml-20 [@media_(min-width:980px)]:border-b [@media_(min-width:980px)]:justify-center [@media_(min-width:980px)]:h-10  border-outline-varient absolute top-14 left-0 right-0">
      <div className="flex font-body-s gap-4 items-center flex-1 max-w-[1280px] main-max ">
        <div className="h-4 w-32 bg-surface-container-low rounded"></div>
        <div className="h-4 w-32 bg-surface-container-low rounded"></div>

        <div className="h-4 w-40 bg-surface-container-low rounded"></div>

        <div className="h-4 w-40 bg-surface-container-low rounded"></div>

        <div className="h-4 w-48 bg-surface-container-low rounded"></div>
      </div>
    </section>
  );
};

export default GlobalMetadataSkeleton;
