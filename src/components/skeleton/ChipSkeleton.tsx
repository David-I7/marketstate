import React from "react";

const ChipSkeleton = () => {
  return (
    <div className="flex gap-2 overflow-hidden mb-3 relative ml-3 lg:ml-6">
      <div className="rounded-full min-w-36 bg-surface-container-low h-8"></div>
      <div className="rounded-full min-w-20 bg-surface-container-low h-8"></div>
      <div className="rounded-full min-w-20 bg-surface-container-low h-8"></div>
      <div className="rounded-full min-w-20 bg-surface-container-low h-8"></div>
      <div className="rounded-full min-w-36 bg-surface-container-low h-8"></div>
      <div className="rounded-full min-w-32 bg-surface-container-low h-8"></div>
      <div className="rounded-full min-w-32 bg-surface-container-low h-8"></div>
    </div>
  );
};

export default ChipSkeleton;
