import React, { ReactElement, useState } from "react";
import ChevronDown from "./icons/ChevronDown";
import ChevronUp from "./icons/ChevronUp";

type DropDownProps = {
  label: string;
  children: ReactElement;
  style?: React.CSSProperties;
};

const DropDown = ({ label, children, style }: DropDownProps) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const handleClick = () => {
    setIsExpanded(!isExpanded);
  };

  const clonedChild = React.cloneElement(children, {
    ...children.props,
    onClickClose: handleClick,
  });

  return (
    <>
      <div className="relative">
        <button
          onClick={() => {
            setIsExpanded(!isExpanded);
          }}
          style={style}
          className={`inline-flex items-center justify-between min-h-8 text-on-surface-body font-medium font-body-s bg-surface-container-normal rounded-lg`}
        >
          {label}
          {isExpanded ? <ChevronUp /> : <ChevronDown />}
        </button>
        {isExpanded ? clonedChild : null}
      </div>
    </>
  );
};

export default DropDown;
