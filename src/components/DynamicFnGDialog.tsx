"use client";

import React, { useState } from "react";
import SmallSizeWrapper from "./SmallSizeWrapper";
import FearAndGreedInfoBS from "@/app/components/bottomSheets/FearAndGreedInfoBS";
import MediumSizeWrapper from "./MediumSizeWrapper";
import TooltipContainer from "./TooltipContainer";
import FearAndGreedTooltip from "@/app/components/highlights/FearAndGreedTooltip";
import { MdInfoOutline } from "react-icons/md";

const DynamicFnGDialog = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const toggleVisibility = (value?: boolean) => {
    if (value) return setIsOpen(value);
    setIsOpen(!isOpen);
  };
  const id = "fear_and_greed_tooltip";

  return (
    <>
      <SmallSizeWrapper>
        <FearAndGreedInfoBS
          id={id}
          isOpen={isOpen}
          toggleVisibility={toggleVisibility}
        />
      </SmallSizeWrapper>
      <MediumSizeWrapper>
        <TooltipContainer
          toggleVisibility={toggleVisibility}
          isOpen={isOpen}
          tooltipId={id}
          toolTip={<FearAndGreedTooltip id={id} />}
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
