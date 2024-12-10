import React, { Dispatch, SetStateAction, useRef } from "react";
import { MdClose, MdOutlineSearch } from "react-icons/md";

type SearchBarProps = {
  searchInput: string;
  setSearchInput: Dispatch<SetStateAction<string>>;
  ariaControlsId: string;
};

const SearchBar = ({
  searchInput,
  setSearchInput,
  ariaControlsId,
}: SearchBarProps) => {
  const searchRef = useRef<HTMLInputElement>(null);

  return (
    <div className="relative max-w-[800]">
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
              id="searchBarInput"
              role="combobox"
              aria-haspopup={"listbox"}
              aria-controls={ariaControlsId}
              aria-expanded={true}
              aria-label="Search"
              ref={searchRef}
              autoComplete="off"
              name="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              type="search"
              placeholder="Search currency..."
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
    </div>
  );
};

export default SearchBar;
