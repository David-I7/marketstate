import { ReactNode } from "react";
import { useRouter } from "next/navigation";

type FilterChipProps = {
  trailingIcon?: ReactNode;
  leadingIcon?: ReactNode;
  label: string;
  categoryId?: string;
  selectedCategory?: string;
  perPage?: number;
  type: "DROPDOWN" | "REGULAR";
};

const FilterChipLink = ({
  label,
  trailingIcon,
  leadingIcon,
  categoryId,
  selectedCategory,
  perPage,
  type,
}: FilterChipProps) => {
  const router = useRouter();

  const clickedStyles =
    type === "DROPDOWN"
      ? "bg-surface-container-normal"
      : selectedCategory === categoryId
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
    if (type === "DROPDOWN") return;

    if (selectedCategory === categoryId) {
      router.push(`/?per_page=${perPage}`, { scroll: false });
    } else {
      router.push(`/?per_page=${perPage}&category=${categoryId}`, {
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
