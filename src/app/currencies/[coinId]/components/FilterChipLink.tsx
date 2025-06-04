import Link from "next/link";
import { ReactNode } from "react";

type FilterChipProps = {
  trailingIcon?: ReactNode;
  leadingIcon?: ReactNode;
  label: ReactNode;
  link: string;
  target?: string;
  style?: React.CSSProperties;
};

const FilterChipLink = ({
  label,
  trailingIcon,
  leadingIcon,
  link,
  target = "_self",
  style,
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
      {target === "_blank" ? (
        <a
          target={target}
          style={style}
          href={link}
          className={`${padding} bg-surface-container-normal h-8 rounded-full font-body-s font-medium hover:brightness-85  flex items-center gap-2 text-nowrap`}
        >
          {leadingIcon}
          {label}
          {trailingIcon}
        </a>
      ) : (
        <Link
          prefetch={false}
          style={style}
          href={link}
          className={`${padding} bg-surface-container-normal h-8 rounded-full font-body-s font-medium hover:brightness-85  flex items-center gap-2 text-nowrap`}
        >
          {leadingIcon}
          {label}
          {trailingIcon}
        </Link>
      )}
    </>
  );
};

export default FilterChipLink;
