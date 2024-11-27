import React from "react";

type HeatMapProps = {
  index: number;
  gridCellCount: number;
  depth?: number;
};

const HeatmapSkeleton = ({ index, gridCellCount, depth }: HeatMapProps) => {
  if (depth === 3)
    return (
      <div className="grid grid-cols-1 grid-rows-2 gap-[2px]">
        <div
          className={`bg-surface-container-low flex flex-col items-center max-w-full w-full max-h-full h-full justify-center overflow-hidden p-2`}
        ></div>
        <div
          className={`bg-surface-container-low flex flex-col items-center max-w-full w-full max-h-full h-full justify-center overflow-hidden p-2`}
        ></div>
      </div>
    );

  const currentDepth = depth ? depth : 0;

  return (
    <div className="heatmap-grid">
      <div className="heatmap-item">
        <div
          className={`bg-surface-container-low flex flex-col items-center max-w-full w-full max-h-full h-full justify-center overflow-hidden p-2`}
        ></div>
      </div>
      <div className="heatmap-item text-[0.5em] leading-[1em]">
        <div
          className={`bg-surface-container-low flex flex-col items-center max-w-full w-full max-h-full h-full justify-center overflow-hidden p-2`}
        ></div>
        <div
          className={`bg-surface-container-low flex flex-col items-center max-w-full w-full max-h-full h-full justify-center overflow-hidden p-2`}
        ></div>
      </div>

      <HeatmapSkeleton
        gridCellCount={gridCellCount}
        index={index + 3}
        depth={currentDepth + 1}
      />
    </div>
  );
};

export default HeatmapSkeleton;
