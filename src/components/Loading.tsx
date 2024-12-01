import React from "react";
import LoadingSpinner from "./LoadingSpinner";

const Loading = () => {
  return (
    <div className="absolute-center flex flex-col items-center gap-2 animate-pulse">
      <LoadingSpinner />
      Loading
    </div>
  );
};

export default Loading;
