import React from "react";

const Heatmap = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <mask id="path-2-inside-1_593_5372">
        <rect x="1.5" y="1.5" width="10" height="10" rx="1" />
      </mask>
      <rect x="1.5" y="1.5" width="10" height="10" rx="1" />
      <rect
        x="1.5"
        y="1.5"
        width="10"
        height="10"
        rx="1"
        strokeWidth="3"
        mask="url(#path-2-inside-1_593_5372)"
      />
      <mask id="path-3-inside-2_593_5372" fill="white">
        <rect x="12.5" y="1.5" width="10" height="10" rx="1" />
      </mask>
      <rect x="12.5" y="1.5" width="10" height="10" rx="1" fill="#333333" />
      <rect
        x="12.5"
        y="1.5"
        width="10"
        height="10"
        rx="1"
        strokeWidth="3"
        mask="url(#path-3-inside-2_593_5372)"
      />
      <mask id="path-5-inside-3_593_5372">
        <rect x="1.5" y="12.5" width="10" height="10" rx="1" />
      </mask>
      <rect x="1.5" y="12.5" width="10" height="10" rx="1" fill="#333333" />
      <rect
        x="1.5"
        y="12.5"
        width="10"
        height="10"
        rx="1"
        strokeWidth="3"
        mask="url(#path-5-inside-3_593_5372)"
      />
      <mask id="path-6-inside-4_593_5372">
        <rect x="12.5" y="12.5" width="10" height="10" rx="1" />
      </mask>
      <rect x="12.5" y="12.5" width="10" height="10" rx="1" />
      <rect
        x="12.5"
        y="12.5"
        width="10"
        height="10"
        rx="1"
        strokeWidth="3"
        mask="url(#path-6-inside-4_593_5372)"
      />
    </svg>
  );
};

export default Heatmap;
