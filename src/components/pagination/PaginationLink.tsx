import Link from "next/link";
import { MdChevronLeft, MdChevronRight, MdMoreHoriz } from "react-icons/md";

type PaginationLinkProps = {
  type?: "REGULAR" | "MORE" | "BACK" | "NEXT";
  pageNumber?: number;
  selected?: boolean;
  nextPage?: TogglePages;
  backPage?: TogglePages;
  perPage: number;
  category?: string;
  pathName: string;
};

type TogglePages = {
  pageNumber: number;
  disabled: boolean;
};

const PaginationLink = ({
  type = "REGULAR",
  pageNumber,
  selected = false,
  nextPage,
  backPage,
  perPage,
  category,
  pathName,
}: PaginationLinkProps) => {
  const selectedStyles = selected
    ? `bg-secondary text-on-secondary pointer-events-none `
    : "bg-surface-container-normal";

  return (
    <>
      {type === "MORE" && (
        <li className="min-w-8 max-h-8 min-h-8 grid place-content-center">
          <MdMoreHoriz size={24} />
        </li>
      )}
      {type === "BACK" && (
        <li>
          <Link
            prefetch={false}
            aria-label="Previous page"
            aria-disabled={backPage?.disabled}
            href={`${pathName}?page=${
              backPage?.pageNumber
            }&per_page=${perPage}${category ? `&category=${category}` : ""}`}
            className={`${
              backPage?.disabled ? "disabled" : ""
            } min-w-8 mr-1 max-h-8 min-h-8 grid place-content-center`}
          >
            <MdChevronLeft size={24} />
          </Link>
        </li>
      )}
      {type === "NEXT" && (
        <li>
          <Link
            prefetch={false}
            aria-label="Next page"
            aria-disabled={nextPage?.disabled}
            href={`${pathName}?page=${
              nextPage?.pageNumber
            }&per_page=${perPage}${category ? `&category=${category}` : ""}`}
            className={`${
              nextPage?.disabled ? "disabled" : ""
            } min-w-8 mr-1 max-h-8 min-h-8 grid place-content-center`}
          >
            <MdChevronRight size={24} />
          </Link>
        </li>
      )}
      {type === "REGULAR" && (
        <>
          <li>
            <Link
              aria-current={selected}
              aria-label={`Page ${pageNumber}`}
              aria-disabled={selected}
              prefetch={false}
              role="button"
              href={`${pathName}?page=${pageNumber}&per_page=${perPage}${
                category ? `&category=${category}` : ""
              }`}
              className={`${selectedStyles} grid place-content-center min-w-8 px-2 max-h-8 min-h-8 rounded-lg hover:brightness-85`}
            >
              {pageNumber}
            </Link>
          </li>
        </>
      )}
    </>
  );
};

export default PaginationLink;
