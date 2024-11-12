import { ReactNode } from "react";

type FilterChipProps = {
  trailingIcon?: ReactNode;
  leadingIcon?: ReactNode;
  label: string;
  id?: string;
  selectedId?: string;
  handleCategoryChange?: (id: string) => void;
};

const FilterChipLink = ({
  label,
  trailingIcon,
  leadingIcon,
  id,
  selectedId,
  handleCategoryChange,
}: FilterChipProps) => {
  const clickedStyles =
    selectedId === id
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
      onClick={() => handleCategoryChange?.(id!)}
      className={`${padding} ${clickedStyles} h-8 rounded-full font-body-s font-medium hover:brightness-85  flex items-center gap-2 text-nowrap`}
    >
      {leadingIcon}
      {label}
      {trailingIcon}
    </button>
  );
};

export default FilterChipLink;
