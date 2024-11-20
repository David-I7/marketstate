"use client";

import React, { ReactElement } from "react";
import { MdInfoOutline } from "react-icons/md";

type InfoModalProps = {
  children: ReactElement;
  toggleVisibility: () => void;
  isOpen: boolean;
  id: string;
  size?: number;
};

const InfoModal = ({
  children,
  isOpen,
  id,
  toggleVisibility,
  size = 18,
}: InfoModalProps) => {
  return (
    <div className="relative flex items-center justify-center">
      <button
        aria-controls={id}
        aria-haspopup={isOpen}
        onClick={toggleVisibility}
        className="text-start"
      >
        <MdInfoOutline
          size={size}
          className="fill-on-surface-body-varient-lowest"
          fill="none"
        />
      </button>
      {isOpen && children}
    </div>
  );
};

export default InfoModal;
