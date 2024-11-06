"use client";

import FilterChip from "@/components/FilterChip";
import ChevronDown from "@/components/icons/ChevronDown";
import { MdOutlineDashboardCustomize } from "react-icons/md";
import { CATEGORIES } from "@/data/api";
import { useContext } from "react";
import { HomeContext } from "@/context/HomeContext";

const FilterChipBar = () => {
  const { perPage, category: selectedCategory } = useContext(HomeContext);

  return (
    <section className="flex gap-2 overflow-y-auto mb-3">
      <FilterChip
        type="DROPDOWN"
        leadingIcon={<MdOutlineDashboardCustomize size={18} />}
        label={"Customize"}
        trailingIcon={<ChevronDown />}
      />

      {Object.entries(CATEGORIES).map(([categoryLabel, categoryId]) => (
        <FilterChip
          type="REGULAR"
          key={`fliter_chip_${categoryId}`}
          label={categoryLabel}
          categoryId={categoryId}
          selectedCategory={selectedCategory}
          perPage={perPage}
        />
      ))}
    </section>
  );
};

export default FilterChipBar;
