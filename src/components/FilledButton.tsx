import React, { ReactNode } from "react";
type FilledButtonProps = {
  trailingIcon?: ReactNode;
  leadingIcon?: ReactNode;
  label: string;
  isSpecial?: boolean;
  handleClick?: () => void;
  type?: "button" | "submit" | "reset";
  customStyles?: string;
  disabled?: boolean;
};

const FilledButton = ({
  label,
  type = "button",
  handleClick,
  trailingIcon,
  leadingIcon,
  isSpecial = false,
  customStyles,
  disabled = false,
}: FilledButtonProps) => {
  const padding =
    leadingIcon && trailingIcon
      ? "px-4"
      : leadingIcon
      ? "pl-4 pr-6"
      : trailingIcon
      ? "pl-6 pr-4"
      : "px-6";

  const bgColor = isSpecial
    ? "primary-gradient"
    : "bg-primary hover:brightness-85";

  const disabledStyles = disabled
    ? {
        backgroundColor: "var(--color-state-disabled)",
        color: "var(--color-on-disabled)",
      }
    : {};
  return (
    <button
      style={disabledStyles}
      disabled={disabled}
      className={`${padding} ${bgColor} ${customStyles} text-nowrap font-display text-on-primary rounded-md bg- flex gap-2 h-10 items-center font-body-s font-semibold`}
      type={type}
      onClick={handleClick}
    >
      {leadingIcon}
      {label}
      {trailingIcon}
    </button>
  );
};

export default FilledButton;
