"use client";
import React, { MouseEvent, ReactNode } from "react";

const AboutReadMore = ({ children }: { children: ReactNode }) => {
  const handleClick = (e: MouseEvent) => {
    const parent = e.currentTarget.parentElement!;

    console.log(parent);
  };

  return (
    <div className="relative max-h-48 overflow-clip bg-clip-padding pb-4">
      <div className="about">{children}</div>;
      <button className="text-primary font-medium horizontal-center bottom-0 transition-height">
        Read More
      </button>
    </div>
  );
};

export default AboutReadMore;
