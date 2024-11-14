"use client";
import React, { ReactElement, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { MdChevronRight } from "react-icons/md";

type DropDownProps = {
  children: ReactElement;
};

const ViewMore = ({ children }: DropDownProps) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const handleClick = () => {
    setIsExpanded(!isExpanded);
  };

  const clonedChild = isExpanded
    ? React.cloneElement(children, {
        ...children.props,
        onClickClose: handleClick,
      })
    : null;

  return (
    <>
      <div className="relative">
        <button
          aria-expanded={isExpanded}
          onClick={() => {
            setIsExpanded(!isExpanded);
          }}
          className={`flex items-center text-primary font-medium font-body-s`}
        >
          View More
          <MdChevronRight size={18} />
        </button>
        {isExpanded && clonedChild && createPortal(clonedChild, document.body)}
      </div>
    </>
  );
};

export default ViewMore;
