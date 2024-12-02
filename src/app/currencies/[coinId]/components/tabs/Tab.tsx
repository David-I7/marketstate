import React, { ReactNode } from "react";

type TabProps = {
  label: ReactNode;
  style?: React.CSSProperties;
  handleClick: () => void;
  isSelected: boolean;
};

const Tab = ({ label, style, handleClick, isSelected }: TabProps) => {
  const selectedStyles = isSelected ? "bg-surface-container-lowest" : "";
  return (
    <button
      style={style}
      onClick={handleClick}
      className={`${selectedStyles} font-body-s font-medium text-on-surface-body rounded px-4 h-8 grid place-content-center`}
    >
      {label}
    </button>
  );
};

export default Tab;
