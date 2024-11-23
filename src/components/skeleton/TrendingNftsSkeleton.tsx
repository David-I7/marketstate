import React from "react";

const TrendingNftsSkeleton = () => {
  const SKELETON_COUNT = 7;
  const liSkeletons: React.ReactElement[] = [];
  for (let i = 0; i < SKELETON_COUNT; i++) {
    liSkeletons.push(
      <li
        key={`view_more_${i}`}
        className="flex items-center justify-between gap-2 border-b border-outline-varient py-2 last:border-b-0  min-h-14"
      >
        <div className="flex items-center gap-2">
          <div className="min-h-10 max-h-10 min-w-10 max-w-10 rounded-lg bg-surface-container-low"></div>
          <div className="flex flex-col md:flex-row gap-2 items-center">
            <div className="h-4 rounded bg-surface-container-low w-28"></div>
            <div className="h-3 rounded bg-surface-container-low w-10"></div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-20 h-4 rounded bg-surface-container-low"></div>
          <div className="w-[66px] h-4 bg-surface-container-low rounded flex justify-end"></div>
          <div className="hidden md:block h-10 w-[130px] bg-surface-container-low rounded"></div>
        </div>
      </li>
    );
  }

  return (
    <section className="font-body-s flex-1 overflow-y-auto">
      <div className="flex font-medium justify-between">
        NFT{" "}
        <div className="flex gap-4">
          Price <div className="w-[66px]  flex justify-end">24h%</div>
          <div className="w-[130px] text-end hidden md:block">Last 7 days</div>
        </div>
      </div>
      <ol>{liSkeletons}</ol>
    </section>
  );
};

export default TrendingNftsSkeleton;
