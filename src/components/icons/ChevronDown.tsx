import React from "react";
import { Icon } from "@/interfaces/icons";

const ChevronDown = ({ width = "18px", height = "18px" }: Icon) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 18 18"
      fill="currentColor"
    >
      <path d="M5.5575 6.22125L4.5 7.27875L9 11.7787L13.5 7.27875L12.4425 6.22125L9 9.65625L5.5575 6.22125Z" />
    </svg>
  );
};

export default ChevronDown;
