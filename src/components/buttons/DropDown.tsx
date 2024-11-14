import React, { ReactElement } from "react";
import ChevronDown from "../icons/ChevronDown";
import ChevronUp from "../icons/ChevronUp";

type DropDownProps = {
  label: string;
  children: ReactElement;
  style?: React.CSSProperties;
  containerClass?: string;
  isOpen: boolean;
  toggleVisibility: () => void;
  id: string;
};

const DropDown = ({
  id,
  toggleVisibility,
  isOpen,
  containerClass,
  label,
  children,
  style,
}: DropDownProps) => {
  return (
    <>
      <div className={`${containerClass} relative`}>
        <button
          suppressHydrationWarning
          aria-haspopup={isOpen}
          aria-controls={id}
          onClick={toggleVisibility}
          style={style}
          className={`relative inline-flex items-center justify-between min-h-8 text-on-surface-body font-medium font-body-s bg-surface-container-normal rounded-lg`}
        >
          {label}
          {isOpen ? <ChevronUp /> : <ChevronDown />}
        </button>
        {isOpen ? children : null}
      </div>
    </>
  );
};

export default DropDown;
