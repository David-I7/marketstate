import React from "react";
import IconTarget from "../IconTarget";

type RadioButtonProps = {
  value: string;
  checkedIndex?: boolean;
  onClick: (index: number) => void;
  index: number;
};

const RadioButton = ({
  value,
  checkedIndex,
  onClick,
  index,
}: RadioButtonProps) => {
  const checkedStylesInner = checkedIndex ? "bg-primary" : "";
  const checkedStylesOuter = checkedIndex
    ? "border-primary"
    : "group-hover:bg-primary100 border-outline-normal transition-colors";

  return (
    <IconTarget
      handleClick={() => onClick(index)}
      round="rounded-full"
      hover="hover:bg-surface transition-colors"
      color="group bg-surface-container-lowest"
      icon={
        <div
          tabIndex={1}
          role="radio"
          aria-checked={checkedIndex}
          aria-label={value}
          data-value={value}
          className={`${checkedStylesOuter} min-w-6 min-h-6 rounded-full border flex items-center justify-center transition-colors `}
        >
          <div
            className={`${checkedStylesInner} w-4 h-4 rounded-full transition-colors`}
          ></div>
        </div>
      }
    />
  );
};

export default RadioButton;
