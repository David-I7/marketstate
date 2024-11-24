import Percentage from "@/components/Percentage";
import { RelevantHeatmapData } from "@/lib/coinGecko";
import { formatCurrency, formatPercentage } from "@/utils/numbers";
import React from "react";

type HeatMapProps = {
  index: number;
  data: RelevantHeatmapData[];
  depth?: number;
};

const fontSizeMap: { [index: number]: string } = {
  0: "clamp(1rem,4vw,2.5rem)",
  1: "clamp(0.5rem,2vw,1rem)",
  2: "clamp(0.25rem,1vw,0.5rem)",
};

const cellStyle = {
  smallPriceDecrease: "bg-price-decreasing",
  smallPriceIncrease: "bg-price-increasing",
  largePriceDecrease: "bg-price-descreasing-large",
  largePriceIncrease: "bg-price-increasing-large",
  neutral: "bg-price-neutral",
};

function getCellColor(change_percentage_24h: number): string {
  const NEUTRAL_CHANGE = 0.1;
  const SMALL_CHANGE = 5;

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
  const dif = data.length - 2 - index;
  if (dif < 0)
    return (
      <div className="grid grid-cols-1 grid-rows-1 bg-price-neutral">
        <div className="flex flex-col items-center max-w-full w-full max-h-full h-full justify-center overflow-hidden gap-2 p-2">
          <div className="text-center text-[1.6em] leading-[1em] font-bold">
            {data[index].symbol.toUpperCase()}
          </div>
          <div className="text-center">
            Dominance: {formatPercentage(data[index].dominance)}%
          </div>
        </div>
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
      <div className="heatmap-item">
        <div
          className={`${getCellColor(
            data[index].change_percentage_24h!
          )} flex flex-col items-center max-w-full w-full max-h-full h-full justify-center overflow-hidden p-2`}
        >
          <div className="text-center text-[1.8em] leading-[1em] font-bold">
            {data[index].symbol.toUpperCase()}
          </div>

          <div className="text-center text-[1.2em] leading-[1em] mt-[0.5em] mb-[0.25em]">
            {formatCurrency(data[index].currentPrice!)}
          </div>
          <div className="text-center text-[0.8em] leading-[1em]">
            <Percentage
              currentColor={true}
              percentage={data[index].change_percentage_24h!}
              width={`0.6em`}
              height={`0.4em`}
            />
          </div>

          <div className="text-center text-[1.2em] leading-[1em] mt-[1em]">
            Dominance: {formatPercentage(data[index].dominance)}%
          </div>
        </div>
      </div>
      <div className="heatmap-item text-[0.5em] leading-[1em]">
        <div
          className={`${getCellColor(
            data[index + 1].change_percentage_24h!
          )} flex flex-col items-center max-w-full w-full max-h-full h-full justify-center overflow-hidden p-2`}
        >
          <div className="text-center text-[1.8em] leading-[1em] font-bold">
            {data[index + 1].symbol.toUpperCase()}
          </div>

          <div className="text-center text-[1.2em] leading-[1em] mt-[0.5em] mb-[0.25em]">
            {formatCurrency(data[index + 1].currentPrice!)}
          </div>
          <div className="text-center text-[0.8em] leading-[1em]">
            <Percentage
              currentColor={true}
              percentage={data[index + 1].change_percentage_24h!}
              width={`0.6em`}
              height={`0.4em`}
            />
          </div>

          <div className="text-center text-[1.2em] leading-[1em] mt-[1em]">
            Dominance: {formatPercentage(data[index + 1].dominance)}%
          </div>
        </div>
        <div
          className={`${getCellColor(
            data[index + 2].change_percentage_24h!
          )} flex flex-col items-center max-w-full w-full max-h-full h-full justify-center overflow-hidden p-2`}
        >
          <div className="text-center text-[1.8em] leading-[1em] font-bold">
            {data[index + 2].symbol.toUpperCase()}
          </div>

          <div className="text-center text-[1.2em] leading-[1em] mt-[0.5em] mb-[0.25em]">
            {formatCurrency(data[index + 2].currentPrice!)}
          </div>
          <div className="text-center text-[0.8em] leading-[1em]">
            <Percentage
              currentColor={true}
              percentage={data[index + 2].change_percentage_24h!}
              width={`0.6em`}
              height={`0.4em`}
            />
          </div>

          <div className="text-center text-[1.2em] leading-[1em] mt-[1em]">
            Dominance: {formatPercentage(data[index + 2].dominance)}%
          </div>
        </div>
      </div>

      <Heatmap data={data} index={index + 3} depth={currentDepth + 1} />
    </div>
  );
};

export default Heatmap;
