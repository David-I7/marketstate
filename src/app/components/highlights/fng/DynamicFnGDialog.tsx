"use client";

import React, { Suspense, useState } from "react";
import SmallSizeWrapper from "../../../../components/SmallSizeWrapper";
import MediumSizeWrapper from "../../../../components/MediumSizeWrapper";
import TooltipContainer from "../../../../components/TooltipContainer";
import { MdInfoOutline } from "react-icons/md";
import InfoModal from "@/components/InfoModal";
import { lazy } from "react";

const FearAndGreedInfoBS = lazy(
  () => import("@/app/components/highlights/bottomSheets/FearAndGreedInfoBS")
);
const FearAndGreedTooltip = lazy(
  () => import("@/app/components/highlights/fng/FearAndGreedTooltip")
);

const DynamicFnGDialog = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const toggleVisibility = (value?: boolean) => {
    if (typeof value === "boolean") return setIsOpen(value);
    setIsOpen(!isOpen);
  };
  const id = "fear_and_greed_tooltip";

  return (
    <>
      <SmallSizeWrapper>
        <InfoModal id={id} isOpen={isOpen} toggleVisibility={toggleVisibility}>
          <Suspense fallback={<></>}>
            <FearAndGreedInfoBS id={id} toggleVisibility={toggleVisibility} />
          </Suspense>
        </InfoModal>
      </SmallSizeWrapper>
      <MediumSizeWrapper>
        <TooltipContainer
          toggleVisibility={toggleVisibility}
          isOpen={isOpen}
          tooltipId={id}
          toolTip={
            <Suspense fallback={<></>}>
              <FearAndGreedTooltip id={id} />
            </Suspense>
          }
        >
          <MdInfoOutline
            className="text-on-surface-body-varient-lowest"
            size={18}
          />
        </TooltipContainer>
      </MediumSizeWrapper>
    </>
  );
};

export default DynamicFnGDialog;
