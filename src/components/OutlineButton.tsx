import React, { ReactNode } from "react";

type OutlineButtonProps = {
  trailingIcon?: ReactNode;
  leadingIcon?: ReactNode;
  label: string;
  customStyles?: string;
  handleClick?: () => void;
  type?: "button" | "submit" | "reset";
};

const OutlineButton = ({
  label,
  type = "button",
  handleClick,
  trailingIcon,
  leadingIcon,
  customStyles,
}: OutlineButtonProps) => {
  const DEFAULT_SIZE =
    leadingIcon && trailingIcon
      ? "px-4 h-10"
      : leadingIcon
      ? "pl-4 pr-6 h-10"
      : trailingIcon
      ? "pl-6 pr-4 h-10"
      : "px-6 h-10";

  return (
    <button
      className={
        customStyles
          ? customStyles
          : `${DEFAULT_SIZE} rounded-md flex gap-2 items-center text-body-m font-semibold border-outline-normal border text-primary bg-surface-container-lowest hover:brightness-85 text-nowrap`
      }
      type={type}
      onClick={handleClick}
    >
      {leadingIcon}
      {label}
      {trailingIcon}
    </button>
  );
};

export default OutlineButton;
