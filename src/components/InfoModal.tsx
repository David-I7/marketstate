"use client";

import React, { ReactElement, useState } from "react";
import { MdInfoOutline } from "react-icons/md";

type InfoModalProps = {
  children: ReactElement;
};

const InfoModal = ({ children }: InfoModalProps) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const onClickClose = () => {
    setIsExpanded(!isExpanded);
  };

  const clonedChild = isExpanded
    ? React.cloneElement(children, {
        ...children.props,
        onClickClose,
      })
    : undefined;

  return (
    <div className="relative flex items-center justify-center">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="text-start"
        aria-expanded={isExpanded}
      >
        <MdInfoOutline
          size={18}
          className="fill-on-surface-body-varient-lowest"
          fill="none"
        />
      </button>
      {clonedChild}
    </div>
  );
};

export default InfoModal;
