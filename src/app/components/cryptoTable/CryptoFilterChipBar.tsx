"use client";

import FilterChip from "../../../components/FilterChip";
import FilterChipLink from "@/components/FilterChipLink";
import ChevronDown from "@/components/icons/ChevronDown";
import {
  MdChevronLeft,
  MdChevronRight,
  MdOutlineDashboardCustomize,
} from "react-icons/md";
import { CRYPTO_CATEGORIES } from "@/data/api";
import { CryptoTableContext } from "@/app/context/CryptoTableContext";
import { useContext, useLayoutEffect, useRef } from "react";
import { HomeContext } from "@/context/HomeContext";
import {
  handleWheel,
  setArrowVisibilty,
  handleCarouselResize,
  handleNextWheel,
  handlePreviousWheel,
} from "@/utils/events";
import CustomizeTableFullScreenDialog from "@/components/CustomizeTableFullScreenDialog";

const FilterChipBar = () => {
  const { perPage, category: selectedCategory } = useContext(HomeContext);
  const scrollableRef = useRef<HTMLDivElement>(null);
  const prevRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    setArrowVisibilty(scrollableRef, nextRef, prevRef, 0);

    const handleCarouselResizeWrapper = (e: Event) =>
      handleCarouselResize(e, scrollableRef, nextRef, prevRef);
    window.addEventListener("resize", handleCarouselResizeWrapper);

    return () =>
      window.removeEventListener("resize", handleCarouselResizeWrapper);
  }, []);

  return (
    <section className="group mb-3 overflow-hidden relative ml-3 lg:ml-6">
      <div
        ref={prevRef}
        onClick={(e) => handlePreviousWheel(e, scrollableRef, nextRef, prevRef)}
        className="z-10 cursor-pointer left-3 absolute-vertical-center rounded-full bg-opacity-50 bg-secondary invisible transition-all group-hover:visible"
      >
        <MdChevronLeft size={24} className="fill-on-secondary" />
      </div>
      <div
        ref={nextRef}
        onClick={(e) => handleNextWheel(e, scrollableRef, nextRef, prevRef)}
        className="z-10 cursor-pointer right-3 absolute-vertical-center rounded-full bg-opacity-50 bg-secondary invisible transition-all group-hover:visible"
      >
        <MdChevronRight size={24} className="fill-on-secondary" />
      </div>
      <div
        data-scroll-position="0"
        onWheel={(e) => handleWheel(e, scrollableRef, nextRef, prevRef)}
        ref={scrollableRef}
        className="swipeable inline-flex gap-2 items-center h-10"
      >
        <FilterChip
          type="DROPDOWN"
          leadingIcon={<MdOutlineDashboardCustomize size={18} />}
          label={"Customize"}
          trailingIcon={<ChevronDown />}
          selectedId="customize"
          id=""
        >
          <CustomizeTableFullScreenDialog
            context={CryptoTableContext}
            heading="Customize Table"
            onClickClose={() => {}}
          />
        </FilterChip>

        {Object.entries(CRYPTO_CATEGORIES).map(
          ([categoryLabel, categoryDetails]) => (
            <FilterChipLink
              key={`fliter_chip_${categoryDetails.id}`}
              label={categoryLabel}
              id={categoryDetails.id}
              selectedId={selectedCategory}
              perPage={perPage}
            />
          )
        )}
      </div>
    </section>
  );
};

export default FilterChipBar;
