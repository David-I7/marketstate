"use client";

import React from "react";
import type { IconTarget } from "@/interfaces/icons";

const IconTarget = ({
  handleClick,
  width = "min-w-10 w-10",
  height = "min-h-10 h-10",
  round = "rounded-full",
  hover = "hover:brightness-85",
  icon,
}: IconTarget) => {
  return (
    <div
      onClick={handleClick}
      className={`${width} ${height} ${round} ${hover} bg-surface-container-lowest grid place-content-center cursor-pointer`}
    >
      {icon}
    </div>
  );
};

export default IconTarget;
