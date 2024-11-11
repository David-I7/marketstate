import React, { ReactNode } from "react";

type OutlineButtonProps = {
  trailingIcon?: ReactNode;
  leadingIcon?: ReactNode;
  label: string;
  style?: React.CSSProperties;
  handleClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  disabledStyle: React.CSSProperties;
};

const OutlineButton = ({
  label,
  type = "button",
  handleClick,
  trailingIcon,
  leadingIcon,
  style,
  disabled = false,
  disabledStyle,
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
      disabled={disabled}
      style={disabled ? disabledStyle : style}
      className={`${DEFAULT_SIZE} rounded-md flex gap-2 items-center font-body-s font-semibold border-outline-normal border text-primary bg-surface-container-lowest hover:brightness-85 text-nowrap`}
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
