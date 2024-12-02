import React from "react";

const LoadingSpinner = () => {
  return (
    <div className="w-6 h-6 relative animate-spin">
      <div className="border-2 border-transparent border-t-on-surface-body rounded-full absolute h-full w-full"></div>
      <div className="border-2 border-transparent border-r-on-surface-body rounded-full absolute h-full w-full"></div>
      <div className="border-2 border-transparent border-l-on-surface-body rounded-full absolute h-full w-full"></div>
    </div>
  );
};

export default LoadingSpinner;
