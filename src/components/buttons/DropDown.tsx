import React, { ReactElement, useMemo, useState } from "react";
import ChevronDown from "../icons/ChevronDown";
import ChevronUp from "../icons/ChevronUp";

type DropDownProps = {
  label: string;
  children: ReactElement;
  style?: React.CSSProperties;
  containerClass?: string;
};

const DropDown = ({
  containerClass,
  label,
  children,
  style,
}: DropDownProps) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const id = useMemo(() => crypto.randomUUID(), []);

  const handleClick = () => {
    setIsExpanded(!isExpanded);
  };

  const clonedChild = React.cloneElement(children, {
    ...children.props,
    onClickClose: handleClick,
    id,
  });

  return (
    <>
      <div className={`${containerClass} relative`}>
        <button
          suppressHydrationWarning
          aria-expanded={isExpanded}
          aria-controls={id}
          onClick={() => {
            setIsExpanded(!isExpanded);
          }}
          style={style}
          className={`relative inline-flex items-center justify-between min-h-8 text-on-surface-body font-medium font-body-s bg-surface-container-normal rounded-lg`}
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
