import React, { ReactElement } from "react";

const ChipSkeleton = ({ amount = 6 }: { amount?: number }) => {
  const chips: ReactElement[] = [];

  for (let i = 0; i < amount; i++) {
    chips.push(
      <div
        key={`skeleton_chip_${i}`}
        className="rounded-full min-w-32 bg-surface-container-low h-8"
      ></div>
    );
  }

  return (
    <div className="flex gap-2 overflow-hidden mb-3 relative ml-3 lg:ml-6">
      {chips}
    </div>
  );
};

export default ChipSkeleton;
