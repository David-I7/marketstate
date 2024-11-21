"use client";
import { Suspense, useDeferredValue, useEffect, useState } from "react";
import { lazy } from "react";
import SmallSizeWrapper from "@/components/SmallSizeWrapper";
import MediumSizeWrapper from "@/components/MediumSizeWrapper";
import { DynamicTDProps } from "@/data/table/exchangeTable";
import InfoModal from "@/components/InfoModal";
import ScrimFallback from "@/app/components/highlights/ScrimFallback";
const FiatsInfo = lazy(() => import("../FiatsInfo/FiatsInfo"));
const FiatsInfoDialog = lazy(() => import("../FiatsInfo/FiatsInfoDialog"));

const FiatsInfoState = ({ exchange }: DynamicTDProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const toggleVisibility = () => {
    setIsOpen(!isOpen);
  };
  const id = `fiats_supported_by_${exchange.name}`;

  const ariaControlsId = "search_controls_fiat_list";
  const [filteredFiats, setFilteredFiats] = useState<string[]>(exchange.fiats);
  const [searchInput, setSearchInput] = useState<string>("");
  const deferredInput = useDeferredValue(searchInput);
  const handleFilter = () => {
    setFilteredFiats(
      exchange.fiats.filter((fiat) =>
        fiat.toUpperCase().includes(deferredInput.toUpperCase())
      )
    );
  };

  useEffect(() => {
    if (filteredFiats === exchange.fiats && searchInput === "") return;
    handleFilter();
  }, [deferredInput]);

  return (
    <InfoModal
      size={16}
      id={id}
      isOpen={isOpen}
      toggleVisibility={toggleVisibility}
    >
      <>
        <SmallSizeWrapper>
          <Suspense fallback={<ScrimFallback />}>
            <FiatsInfo
              searchInput={searchInput}
              setSearchInput={setSearchInput}
              ariaControlsId={ariaControlsId}
              filteredFiats={filteredFiats}
              id={id}
              onClickClose={toggleVisibility}
              heading={`${exchange.name} Supported Fiats`}
            />
          </Suspense>
        </SmallSizeWrapper>
        <MediumSizeWrapper>
          <Suspense fallback={<ScrimFallback />}>
            <FiatsInfoDialog
              heading={`${exchange.name} Supported Fiats`}
              searchInput={searchInput}
              setSearchInput={setSearchInput}
              ariaControlsId={ariaControlsId}
              filteredFiats={filteredFiats}
              id={id}
              onClickClose={toggleVisibility}
            />
          </Suspense>
        </MediumSizeWrapper>
      </>
    </InfoModal>
  );
};

export default FiatsInfoState;
