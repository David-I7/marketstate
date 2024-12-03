import React from "react";
import Loading from "../Loading";

const ChartSkeleton = ({}: {}) => {
  return (
    <div className="relative">
      <div className="min-w-72 aspect-[16/12] w-full sm:aspect-video blur-sm bg-[rgba(255,255,255,0.8)] border-r-2 border-b-2 border-outline-varient"></div>
      <Loading />
    </div>
  );
};

export default ChartSkeleton;
