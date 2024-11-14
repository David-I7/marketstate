"use client";
import React, { ReactElement } from "react";
import { createPortal } from "react-dom";
import { MdChevronRight } from "react-icons/md";

type DropDownProps = {
  children: ReactElement;
  toggleDialog: () => void;
  isOpen: boolean;
  id: string;
};

const ViewMore = ({ children, toggleDialog, isOpen, id }: DropDownProps) => {
  return (
    <>
      <div className="relative">
        <button
          aria-controls={id}
          aria-haspopup={isOpen}
          onClick={toggleDialog}
          className={`flex items-center text-primary font-medium font-body-s`}
        >
          View More
          <MdChevronRight size={18} />
        </button>
        {isOpen && children && createPortal(children, document.body)}
      </div>
    </>
  );
};

export default ViewMore;
