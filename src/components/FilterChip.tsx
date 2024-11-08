import React, { ReactElement, useState } from "react";
import { createPortal } from "react-dom";

type FilterChipProps = {
  trailingIcon?: ReactElement;
  leadingIcon?: ReactElement;
  label: string;
  id?: string;
  selectedId?: string;
  type: "DROPDOWN" | "REGULAR";
  children?: ReactElement;
};

const FilterChip = ({
  label,
  trailingIcon,
  leadingIcon,
  id,
  selectedId,
  type,
  children,
}: FilterChipProps) => {
  const [isSelected, setIsSelected] = useState<boolean>(selectedId === id);

  const onClickClose = () => {
    setIsSelected(!isSelected);
  };

  let clonedChild;

  if (children) {
    clonedChild = React.cloneElement(children, {
      ...children.props,
      onClickClose,
    });
  }

  const clickedStyles =
    type === "DROPDOWN"
      ? "bg-surface-container-normal"
      : isSelected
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
    <>
      <button
        onClick={onClickClose}
        className={`${padding} ${clickedStyles} h-8 rounded-full font-body-s font-medium hover:brightness-85  flex items-center gap-2 text-nowrap`}
      >
        {leadingIcon}
        {label}
        {trailingIcon}
      </button>
      {isSelected &&
        type === "DROPDOWN" &&
        createPortal(clonedChild, document.querySelector("body")!)}
    </>
  );
};

export default FilterChip;
