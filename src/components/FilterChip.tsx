"use client";

import { ReactNode, MouseEvent, useState } from "react";

type FilterChipProps = {
  trailingIcon?: ReactNode;
  leadingIcon?: ReactNode;
  label: string;
  handleClick?: () => void;
};

const FilterChip = ({
  label,
  handleClick,
  trailingIcon,
  leadingIcon,
}: FilterChipProps) => {
  const [isClicked, setIsClicked] = useState<boolean>(false);

  const clickedStyles = trailingIcon
    ? "bg-surface-container-normal"
    : isClicked
    ? "bg-secondary text-on-secondary"
    : "bg-surface-container-normal";

  const padding =
    leadingIcon && trailingIcon
      ? "px-2"
      : leadingIcon
      ? "pl-2 pr-4"
      : trailingIcon
      ? "pl-4 pr-2"
      : "px-4";

  return (
    <button
      onClick={() => {
        handleClick?.();
        setIsClicked(!isClicked);
      }}
      className={`${padding} ${clickedStyles} h-8 rounded-full font-body-s font-medium hover:brightness-85  flex items-center gap-2 text-nowrap`}
    >
      {leadingIcon}
      {label}
      {trailingIcon}
    </button>
  );
};

export default FilterChip;
