import { ReactElement, ReactNode } from "react";
import { useRouter } from "next/navigation";

type FilterChipProps = {
  trailingIcon?: ReactNode;
  leadingIcon?: ReactNode;
  label: string;
  id?: string;
  selectedId?: string;
  perPage?: number;
};

const FilterChipLink = ({
  label,
  trailingIcon,
  leadingIcon,
  id,
  selectedId,
  perPage,
}: FilterChipProps) => {
  const router = useRouter();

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

  const handleClick = () => {
    if (selectedId === id) {
      router.push(`/?per_page=${perPage}`, { scroll: false });
    } else {
      router.push(`/?per_page=${perPage}&category=${id}`, {
        scroll: false,
      });
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`${padding} ${clickedStyles} h-8 rounded-full font-body-s font-medium hover:brightness-85  flex items-center gap-2 text-nowrap`}
    >
      {leadingIcon}
      {label}
      {trailingIcon}
    </button>
  );
};

export default FilterChipLink;
