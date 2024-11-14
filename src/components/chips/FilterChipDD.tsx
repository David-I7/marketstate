import React, { ReactElement, useState } from "react";
import { createPortal } from "react-dom";

type FilterChipProps = {
  trailingIcon?: ReactElement;
  leadingIcon?: ReactElement;
  isOpen: boolean;
  toggleState: () => void;
  label: string;
  id?: string;
  children?: ReactElement;
  hasTransform?: boolean;
};

const FilterChipDD = ({
  label,
  trailingIcon,
  leadingIcon,
  id,
  children,
  toggleState,
  isOpen,
  hasTransform = false,
}: FilterChipProps) => {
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
        aria-controls={id}
        aria-haspopup={isOpen}
        onClick={toggleState}
        className={`${padding} bg-surface-container-normal h-8 rounded-full font-body-s font-medium hover:brightness-85  flex items-center gap-2 text-nowrap`}
      >
        {leadingIcon}
        {label}
        {trailingIcon}
      </button>
      {isOpen && hasTransform && createPortal(children, document.body)}
      {isOpen && !hasTransform && children}
    </>
  );
};

export default FilterChipDD;
