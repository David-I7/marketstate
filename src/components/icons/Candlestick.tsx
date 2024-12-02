import React from "react";

const Candlestick = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M8 3V6M8 14V17"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M9.2 6H6.8C6.35817 6 6 6.35817 6 6.8V13.2C6 13.6418 6.35817 14 6.8 14H9.2C9.64183 14 10 13.6418 10 13.2V6.8C10 6.35817 9.64183 6 9.2 6Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M16 7V12M16 17V20"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M17.2 12H14.8C14.3582 12 14 12.3582 14 12.8V16.2C14 16.6418 14.3582 17 14.8 17H17.2C17.6418 17 18 16.6418 18 16.2V12.8C18 12.3582 17.6418 12 17.2 12Z"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
};

export default Candlestick;
