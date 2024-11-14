"use client";
import IconTarget from "@/components/IconTarget";
import React, { useState } from "react";
import { MdArrowBack, MdClose, MdOutlineSearch } from "react-icons/md";

const SearchBar = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const toggleVisiblity = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <div className="flex justify-end flex-1">
        <button
          aria-label="Search"
          onClick={toggleVisiblity}
          className={`${
            isOpen ? "hidden" : "grid"
          } h-10 w-10 rounded-full place-content-center hover:brightness-85 bg-surface`}
          aria-haspopup={isOpen}
        >
          <MdOutlineSearch size={24} />
        </button>
        {isOpen && (
          <div className="flex-1 flex gap-2 items-center">
            <IconTarget
              icon={<MdArrowBack onClick={toggleVisiblity} size={24} />}
            />
            <div
              className="px-3 bg-surface-container-lowest relative flex h-10 rounded-full shadow-search flex-1 max-w-[800]"
              role="combobox"
            >
              <div className="font-body-s text-on-surface-body-varient-low flex items-center gap-1">
                <MdOutlineSearch size={18} />
                <input
                  type="search"
                  placeholder="Search current page..."
                  className="flex-1 bg-transparent outline-0"
                />
              </div>
            </div>
            <div>
              <MdClose size={24} />
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default SearchBar;
