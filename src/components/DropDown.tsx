import React, { ReactElement, useState } from "react";
import ChevronDown from "./icons/ChevronDown";
import ChevronUp from "./icons/ChevronUp";

type DropDownProps = {
  label: string;
  children: ReactElement;
};

const DropDown = ({ label, children }: DropDownProps) => {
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
      <button
        onClick={() => {
          setIsExpanded(!isExpanded);
        }}
        className="flex items-center gap-1 pl-2 pr-1 min-h-8 text-on-surface-body font-medium font-body-s bg-surface-container-normal rounded-lg"
      >
        {label}
        {isExpanded ? <ChevronUp /> : <ChevronDown />}
      </button>
      {isExpanded ? clonedChild : null}
    </>
  );
};

export default DropDown;
