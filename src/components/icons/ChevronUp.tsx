import React from "react";
import type { Icon } from "@/interfaces/icons";

const ChevronUp = ({ width = "18px", height = "18px" }: Icon) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M16.59 15.705L18 14.295L12 8.29498L6 14.295L7.41 15.705L12 11.125L16.59 15.705Z" />
    </svg>
  );
};

export default ChevronUp;
