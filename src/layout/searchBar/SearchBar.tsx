"use client";
import IconTarget from "@/components/IconTarget";
import React, { ReactElement, useContext, useEffect, useRef } from "react";
import { MdArrowBack, MdClose, MdOutlineSearch } from "react-icons/md";
import { SearchBarStateActions } from "./SearchState";
import { SearchContext } from "@/context/SearchContext";

type SearchBarProps = {
  children: ReactElement;
  toggleSearchBar: React.Dispatch<SearchBarStateActions>;
  searchIsFocused: boolean;
};

const SearchBar = React.memo(
  ({ searchIsFocused, toggleSearchBar, children }: SearchBarProps) => {
    const { searchInput, setSearchInput, popupId } = useContext(SearchContext);
    const searchRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
      if (searchIsFocused) searchRef.current!.focus();
    }, [searchIsFocused]);

    return (
      <div className={`flex-1 flex gap-2 items-center`}>
        <IconTarget
          color="sm:hidden bg-surface"
          icon={
            <MdArrowBack
              onClick={() => toggleSearchBar("CLOSE_SEARCHBAR")}
              size={24}
            />
          }
        />
        <div className="relative flex-1 max-w-[800]">
          <div
            onClick={() => {
              searchRef.current!.focus();
            }}
            className={`pl-3 pr-1 cursor-text bg-surface-container-lowest items-center 
                relative flex h-10 rounded-full shadow-search border border-outline-varient
                focus-within:outline focus-within:outline-1 focus-within:outline-offset-[-1px]  focus-within:outline-primary
                `}
          >
            <div className="flex-1">
              <div className="font-body-s text-on-surface-body-varient-low flex items-center gap-1">
                <MdOutlineSearch size={18} />
                <input
                  role="combobox"
                  onFocus={() => toggleSearchBar("FOCUS_POPUP")}
                  onBlur={(e) => {
                    toggleSearchBar("BLUR_POPUP");
                  }}
                  aria-expanded={searchIsFocused}
                  aria-haspopup={"listbox"}
                  aria-controls={popupId}
                  aria-label="Search"
                  ref={searchRef}
                  autoComplete="off"
                  name="search"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  type="search"
                  placeholder="Search current page..."
                  className="flex-1 bg-transparent outline-0 w-0"
                />
              </div>
            </div>
            <button
              onClick={() => {
                setSearchInput("");
              }}
              className={`${
                searchInput.length > 0 ? "block" : "hidden"
              } cursor-pointer ml-2 close h-10 w-10 rounded-full grid place-content-center`}
            >
              <MdClose size={24} />
            </button>
          </div>
          {searchIsFocused ? children : null}
        </div>
      </div>
    );
  }
);

SearchBar.displayName = "SearchBar";

export default SearchBar;
