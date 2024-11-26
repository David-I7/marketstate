import Percentage from "@/components/Percentage";
import { RelevantHeatmapData } from "@/lib/coinGecko";
import { formatCurrency, formatPercentage } from "@/utils/numbers";
import Link from "next/link";
import React from "react";
import { getCellColor } from "./Heatmap";

const HeatmapItemTwo = ({
  childOne,
  childTwo,
}: {
  childOne: RelevantHeatmapData;
  childTwo: RelevantHeatmapData;
}) => {
  return (
    <div className="heatmap-item text-[0.5em] leading-[1em]">
      <Link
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
    </div>
  );
};

export default HeatmapItemTwo;
