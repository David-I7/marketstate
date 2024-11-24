import React from "react";

const FearAndGreedSkeleton = () => {
  return (
    <div className="min-w-full min-h-full flex flex-col">
      <div className="flex gap-2">
        <div className="h-5 rounded w-40 bg-surface-container-low"></div>
        <div className="rounded h-[18px] w-[18px] bg-surface-container-low"></div>
      </div>
      <div className="flex-1 flex justify-center items-center">
        <div className="w-[170px] h-[85px] bg-surface-container-low rounded-tl-full rounded-tr-full"></div>
      </div>
    </div>
  );
};

export default FearAndGreedSkeleton;
