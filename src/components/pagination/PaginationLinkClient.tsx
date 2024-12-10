import { MdChevronLeft, MdChevronRight, MdMoreHoriz } from "react-icons/md";

type PaginationLinkClientProps = {
  type?: "REGULAR" | "MORE" | "BACK" | "NEXT";
  pageNumber?: number;
  selected?: boolean;
  nextPage?: TogglePages;
  backPage?: TogglePages;
  handleClick: (perPage: number) => void;
};

type TogglePages = {
  pageNumber: number;
  disabled: boolean;
};

const PaginationLinkClient = ({
  type = "REGULAR",
  pageNumber,
  selected = false,
  nextPage,
  backPage,
  handleClick,
}: PaginationLinkClientProps) => {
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
          <button
            aria-label="Previous page"
            aria-disabled={backPage?.disabled}
            onClick={() => handleClick(backPage!.pageNumber!)}
            className={`${
              backPage?.disabled ? "disabled" : ""
            } min-w-8 mr-1 max-h-8 min-h-8 grid place-content-center`}
          >
            <MdChevronLeft size={24} />
          </button>
        </li>
      )}
      {type === "NEXT" && (
        <li>
          <button
            aria-label="Next page"
            aria-disabled={nextPage?.disabled}
            onClick={() => handleClick(nextPage!.pageNumber!)}
            className={`${
              nextPage?.disabled ? "disabled" : ""
            } min-w-8 mr-1 max-h-8 min-h-8 grid place-content-center`}
          >
            <MdChevronRight size={24} />
          </button>
        </li>
      )}
      {type === "REGULAR" && (
        <>
          <li>
            <button
              aria-current={selected}
              aria-label={`Page ${pageNumber}`}
              aria-disabled={selected}
              role="button"
              onClick={() => handleClick(pageNumber!)}
              className={`${selectedStyles} grid place-content-center min-w-8 px-2 max-h-8 min-h-8 rounded-lg hover:brightness-85`}
            >
              {pageNumber}
            </button>
          </li>
        </>
      )}
    </>
  );
};

export default PaginationLinkClient;
