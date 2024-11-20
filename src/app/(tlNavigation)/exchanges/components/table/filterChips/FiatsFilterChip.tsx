"use client";
import FilterChipDD from "@/components/chips/FilterChipDD";
import ChevronDown from "@/components/icons/ChevronDown";
import React, { useState } from "react";

const FiatsFilterChip = () => {
  const fiatsId = "exchange_fiatsId_filter_chip";
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const toggleState = () => {
    setIsOpen(!isOpen);
  };
  return (
    <FilterChipDD
      isOpen={isOpen}
      toggleState={toggleState}
      label={"Fiats supported"}
      trailingIcon={<ChevronDown />}
      id={fiatsId}
    >
      <></>
    </FilterChipDD>
  );
};

export default FiatsFilterChip;
