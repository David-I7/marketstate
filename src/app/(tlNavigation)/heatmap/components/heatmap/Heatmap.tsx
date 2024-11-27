import Percentage from "@/components/Percentage";
import TooltipContainer from "@/components/TooltipContainer";
import { RelevantHeatmapData } from "@/lib/coinGecko";
import { formatCurrency, formatPercentage } from "@/utils/numbers";
import Link from "next/link";
import React from "react";
import HeatmapItemOne from "./HeatmapItemOne";
import HeatmapItemTwo from "./HeatmapItemTwo";
import NonHeatmapItem from "./NonHeatmapItem";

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
        <NonHeatmapItem data={data[index]} />
        <NonHeatmapItem data={data[index + 1]} />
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
