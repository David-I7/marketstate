import React from "react";
import IconTarget from "./IconTarget";

type RadioButtonProps = {
  value: string;
  name: string;
  checked?: boolean;
};

const RadioButton = ({ value, name, checked }: RadioButtonProps) => {
  const checkedStylesInner = checked ? "bg-primary" : "";
  const checkedStylesOuter = checked
    ? "border-primary"
    : "group-hover:bg-primary100 border-outline-normal transition-colors";

  return (
    <IconTarget
      round="rounded-full"
      hover="hover:bg-surface transition-colors"
      color="group bg-surface-container-lowest"
      icon={
        <div
          className={`${checkedStylesOuter} min-w-6 min-h-6 rounded-full border  flex items-center justify-center `}
        >
          <div
            aria-checked={checked}
            aria-label={value}
            data-value={value}
            className={`${checkedStylesInner} w-4 h-4 rounded-full`}
          ></div>
        </div>
      }
    />
  );
};

export default RadioButton;
