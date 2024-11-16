import React, { ReactElement, useRef } from "react";
import { MdOutlineSearch } from "react-icons/md";
import { SearchBarStateActions } from "./SearchState";

type SearchButtonProps = {
  searchBarIsOpen: boolean;
  togglesearchBarIsOpen: React.Dispatch<SearchBarStateActions>;
  children: ReactElement;
};

const SearchButton = React.memo(
  ({ searchBarIsOpen, togglesearchBarIsOpen, children }: SearchButtonProps) => {
    const buttonRef = useRef<HTMLButtonElement>(null);

    return (
      <>
        <button
          ref={buttonRef}
          aria-label="Search"
          onClick={() => togglesearchBarIsOpen("SHOW_SEARCHBAR")}
          className={`${
            searchBarIsOpen ? "hidden" : "grid"
          } h-10 w-10 rounded-full place-content-center hover:brightness-85 bg-surface`}
          aria-haspopup={searchBarIsOpen}
        >
          <MdOutlineSearch size={24} />
        </button>
        {searchBarIsOpen && children}
      </>
    );
  }
);

SearchButton.displayName = "SearchButton";

export default SearchButton;
