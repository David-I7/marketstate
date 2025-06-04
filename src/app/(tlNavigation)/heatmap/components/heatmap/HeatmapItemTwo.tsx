"use client";
import Percentage from "@/components/Percentage";
import { RelevantHeatmapData } from "@/lib/coinGecko";
import { formatCurrency, formatPercentage } from "@/utils/numbers";
import Link from "next/link";
import React, { Suspense, useCallback, useState } from "react";
import { getCellColor } from "./Heatmap";
import TooltipContainer from "@/components/TooltipContainer";
import { onMouseMoveHeatmap } from "@/utils/tooltip";
import HeatmapTooltip from "./HeatmapTooltip";

const HeatmapItemTwo = ({
  childOne,
  childTwo,
}: {
  childOne: RelevantHeatmapData;
  childTwo: RelevantHeatmapData;
}) => {
  const [childOneIsOpen, setChildOneIsOpen] = useState<boolean>(false);
  const childOneTooltipId = `tooltip_heatmap_for_${childOne.symbol}`;

  const toggleVisibilityChildOne = useCallback(() => {
    setChildOneIsOpen(!childOneIsOpen);
  }, [childOneIsOpen]);

  const [childTwoIsOpen, setChildTwoIsOpen] = useState<boolean>(false);
  const childTwoTooltipId = `tooltip_heatmap_for_${childTwo.symbol}`;

  const toggleVisibilityChildTwo = useCallback(() => {
    setChildTwoIsOpen(!childTwoIsOpen);
  }, [childTwoIsOpen]);

  return (
    <div className="heatmap-item text-[0.5em] leading-[1em]">
      <TooltipContainer
        toggleVisibility={toggleVisibilityChildOne}
        onMouseMove={onMouseMoveHeatmap}
        toolTip={
          <Suspense fallback={<></>}>
            <HeatmapTooltip data={childOne} tooltipId={childOneTooltipId} />
          </Suspense>
        }
        isOpen={childOneIsOpen}
        tooltipId={childOneTooltipId}
        style={{ width: "100%", height: "100%" }}
      >
        <Link
          prefetch={false}
          style={{ pointerEvents: childOne.id ? "auto" : "none" }}
          href={`/currencies/${childOne.id}`}
          className={`${getCellColor(
            childOne.change_percentage_24h!
          )} flex flex-col items-center max-w-full w-full max-h-full h-full justify-center overflow-hidden p-2`}
        >
          <div className="text-center text-[1.8em] leading-[1em] font-bold">
            {childOne.symbol.toUpperCase()}
          </div>

          {childOne.currentPrice && (
            <div className="text-center text-[1.2em] leading-[1em] mt-[0.5em] mb-[0.25em]">
              {formatCurrency(childOne.currentPrice!)}
            </div>
          )}
          {childOne.change_percentage_24h && (
            <div className="text-center text-[1em] mt-[0.2em] leading-[1em]">
              <Percentage
                style={{ gap: "0.5em" }}
                currentColor={true}
                percentage={childOne.change_percentage_24h!}
                width={`0.8em`}
                height={`0.8em`}
              />
            </div>
          )}

          <div className="text-center text-[1.2em] leading-[1em] mt-[1em]">
            Dominance: {formatPercentage(childOne.dominance)}%
          </div>
        </Link>
      </TooltipContainer>
      <TooltipContainer
        toggleVisibility={toggleVisibilityChildTwo}
        onMouseMove={onMouseMoveHeatmap}
        toolTip={
          <Suspense fallback={<></>}>
            <HeatmapTooltip data={childTwo} tooltipId={childTwoTooltipId} />
          </Suspense>
        }
        isOpen={childTwoIsOpen}
        tooltipId={childTwoTooltipId}
        style={{ width: "100%", height: "100%" }}
      >
        <Link
          style={{ pointerEvents: childTwo.id ? "auto" : "none" }}
          href={`/currencies/${childTwo.id}`}
          className={`${getCellColor(
            childTwo.change_percentage_24h!
          )} flex flex-col items-center max-w-full w-full max-h-full h-full justify-center overflow-hidden p-2`}
        >
          <div className="text-center text-[1.8em] leading-[1em] font-bold">
            {childTwo.symbol.toUpperCase()}
          </div>
          {childTwo.currentPrice && (
            <div className="text-center text-[1.2em] leading-[1em] mt-[0.5em] mb-[0.25em]">
              {formatCurrency(childTwo.currentPrice!)}
            </div>
          )}

          {childTwo.change_percentage_24h && (
            <div className="text-center text-[1em] mt-[0.2em] leading-[1em]">
              <Percentage
                style={{ gap: "0.5em" }}
                currentColor={true}
                percentage={childTwo.change_percentage_24h!}
                width={`0.8em`}
                height={`0.8em`}
              />
            </div>
          )}

          <div className="text-center text-[1.2em] leading-[1em] mt-[1em]">
            Dominance: {formatPercentage(childTwo.dominance)}%
          </div>
        </Link>
      </TooltipContainer>
    </div>
  );
};

export default HeatmapItemTwo;
