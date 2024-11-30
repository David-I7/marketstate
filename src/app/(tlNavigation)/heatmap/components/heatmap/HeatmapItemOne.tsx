"use client";
import Percentage from "@/components/Percentage";
import { RelevantHeatmapData } from "@/lib/coinGecko";
import { formatCurrency, formatPercentage } from "@/utils/numbers";
import React, { MouseEvent, Suspense, useState } from "react";
import { getCellColor } from "./Heatmap";
import Link from "next/link";
import TooltipContainer from "@/components/TooltipContainer";
import { lazy } from "react";
import { onMouseMoveHeatmap } from "@/utils/tooltip";

const HeatmapTooltip = lazy(() => import("./HeatmapTooltip"));

const HeatmapItemOne = ({ data }: { data: RelevantHeatmapData }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const tooltipId = `tooltip_heatmap_for_${data.symbol}`;

  const toggleVisibility = () => {
    setIsOpen(!isOpen);
  };
  return (
    <div className="heatmap-item">
      <TooltipContainer
        toggleVisibility={toggleVisibility}
        onMouseMove={onMouseMoveHeatmap}
        toolTip={
          <Suspense fallback={<></>}>
            <HeatmapTooltip data={data} tooltipId={tooltipId} />
          </Suspense>
        }
        isOpen={isOpen}
        tooltipId={tooltipId}
        style={{ width: "100%", height: "100%" }}
      >
        <Link
          style={{ pointerEvents: data.id ? "auto" : "none" }}
          href={`/currencies/${data.id}`}
          className={`${getCellColor(
            data.change_percentage_24h!
          )} flex flex-col items-center max-w-full w-full max-h-full h-full justify-center overflow-hidden p-2`}
        >
          <div className="text-center text-[1.8em] leading-[1em] font-bold">
            {data.symbol.toUpperCase()}
          </div>
          {data.currentPrice && (
            <div className="text-center text-[1.2em] leading-[1em] mt-[0.5em] mb-[0.25em]">
              {formatCurrency(data.currentPrice)}
            </div>
          )}
          {data.change_percentage_24h && (
            <div className="text-center text-[1em] mt-[0.2em] leading-[1em]">
              <Percentage
                style={{ gap: "0.5em" }}
                currentColor={true}
                percentage={data.change_percentage_24h}
                width={`0.8em`}
                height={`0.8em`}
              />
            </div>
          )}

          <div className="text-center text-[1.2em] leading-[1em] mt-[1em]">
            Dominance: {formatPercentage(data.dominance)}%
          </div>
        </Link>
      </TooltipContainer>
    </div>
  );
};

export default HeatmapItemOne;
