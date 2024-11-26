import Percentage from "@/components/Percentage";
import TooltipContainer from "@/components/TooltipContainer";
import { RelevantHeatmapData } from "@/lib/coinGecko";
import { formatCurrency, formatPercentage } from "@/utils/numbers";
import Link from "next/link";
import React from "react";
import HeatmapItemOne from "./HeatmapItemOne";
import HeatmapItemTwo from "./HeatmapItemTwo";

type HeatMapProps = {
  index: number;
  data: RelevantHeatmapData[];
  depth?: number;
};

const fontSizeMap: { [index: number]: string } = {
  0: "clamp(16px,4vw,32px)",
  1: "clamp(8px,2vw,12px)",
  2: "clamp(2px,1vw,5px)",
};

const cellStyle = {
  smallPriceDecrease: "bg-price-decreasing",
  smallPriceIncrease: "bg-price-increasing",
  largePriceDecrease: "bg-price-descreasing-large",
  largePriceIncrease: "bg-price-increasing-large",
  neutral: "bg-price-neutral",
};

export function getCellColor(change_percentage_24h: number): string {
  const NEUTRAL_CHANGE = 0.1;
  const SMALL_CHANGE = 5;

  if (!change_percentage_24h) return cellStyle.neutral;
  if (
    change_percentage_24h > -NEUTRAL_CHANGE &&
    change_percentage_24h < NEUTRAL_CHANGE
  ) {
    //neutral change
    return cellStyle.neutral;
  } else if (
    change_percentage_24h < -NEUTRAL_CHANGE &&
    change_percentage_24h > -SMALL_CHANGE
  ) {
    //small price decrease
    return cellStyle.smallPriceDecrease;
  } else if (
    change_percentage_24h > NEUTRAL_CHANGE &&
    change_percentage_24h < SMALL_CHANGE
  ) {
    //small price increase
    return cellStyle.smallPriceIncrease;
  } else if (change_percentage_24h > SMALL_CHANGE) {
    //large price increase
    return cellStyle.largePriceIncrease;
  } else if (change_percentage_24h < -SMALL_CHANGE) {
    //large price decrease
    return cellStyle.largePriceDecrease;
  }

  return "";
}

const Heatmap = ({ index, data, depth }: HeatMapProps) => {
  if (depth === 3)
    return (
      <div
        style={{
          fontSize: `${fontSizeMap[depth + 1]}`,
          lineHeight: `${fontSizeMap[depth + 1]}`,
          color: "white",
        }}
        className="grid grid-cols-1 grid-rows-2 gap-[2px]"
      >
        <Link
          style={{ pointerEvents: data[index].id ? "auto" : "none" }}
          href={`/currencies/${data[index].id}`}
          className={`${getCellColor(
            data[index].change_percentage_24h!
          )} text-[0.5em] leading-[1em] flex flex-col items-center max-w-full w-full max-h-full h-full justify-center overflow-hidden p-2`}
        >
          <div className="text-center text-[1.8em] leading-[1em] font-bold">
            {data[index].symbol.toUpperCase()}
          </div>

          {data[index].currentPrice && (
            <div className="text-center text-[1.2em] leading-[1em] mt-[0.5em] mb-[0.25em]">
              {formatCurrency(data[index + 1].currentPrice!)}
            </div>
          )}
          {data[index].change_percentage_24h && (
            <div className="text-center text-[1em] leading-[1em] mt-[0.2em]">
              <Percentage
                style={{ gap: "0.5em", height: "max-content" }}
                currentColor={true}
                percentage={data[index].change_percentage_24h!}
                width={`0.8em`}
                height={`0.8em`}
              />
            </div>
          )}

          <div className="text-center text-[1.2em] leading-[1em] mt-[1em]">
            Dominance: {formatPercentage(data[index].dominance)}%
          </div>
        </Link>

        <Link
          style={{ pointerEvents: data[index + 1].id ? "auto" : "none" }}
          href={`/currencies/${data[index + 1].id}`}
          className={`${getCellColor(
            data[index + 1].change_percentage_24h!
          )} text-[0.5em] leading-[1em] flex flex-col items-center max-w-full w-full max-h-full h-full justify-center overflow-hidden p-2`}
        >
          <div className="text-center text-[1.8em] leading-[1em] font-bold">
            {data[index + 1].symbol.toUpperCase()}
          </div>

          {data[index + 1].currentPrice && (
            <div className="text-center text-[1.2em] leading-[1em] mt-[0.5em] mb-[0.25em]">
              {formatCurrency(data[index + 1].currentPrice!)}
            </div>
          )}
          {data[index + 1].change_percentage_24h && (
            <div className="text-center text-[1em] leading-[1em] mt-[0.2em]">
              <Percentage
                style={{ gap: "0.5em", height: "max-content" }}
                currentColor={true}
                percentage={data[index + 1].change_percentage_24h!}
                width={`0.8em`}
                height={`0.8em`}
              />
            </div>
          )}

          <div className="text-center text-[1.2em] leading-[1em] mt-[1em]">
            Dominance: {formatPercentage(data[index + 1].dominance)}%
          </div>
        </Link>
      </div>
    );

  const currentDepth = depth ? depth : 0;

  return (
    <div
      style={{
        fontSize: `${fontSizeMap[currentDepth]}`,
        lineHeight: `${fontSizeMap[currentDepth]}`,
        color: "white",
      }}
      className="heatmap-grid"
    >
      <HeatmapItemOne data={data[index]} />
      <HeatmapItemTwo childOne={data[index + 1]} childTwo={data[index + 2]} />

      <Heatmap data={data} index={index + 3} depth={currentDepth + 1} />
    </div>
  );
};

export default Heatmap;
