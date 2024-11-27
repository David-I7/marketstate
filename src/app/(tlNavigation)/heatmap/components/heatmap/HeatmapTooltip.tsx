import Percentage from "@/components/Percentage";
import { RelevantHeatmapData } from "@/lib/coinGecko";
import React from "react";
import { getCellColor } from "./Heatmap";
import { formatCurrency, toLocaleString } from "@/utils/numbers";

const HeatmapTooltip = ({
  tooltipId,
  data,
}: {
  tooltipId: string;
  data: RelevantHeatmapData;
}) => {
  return (
    <div
      id={tooltipId}
      className="bg-surface-container-lowest font-body-s leading-[21px] text-on-surface-body py-2 px-3 rounded-lg shadow-level-2 flex-col hidden fixed z-40"
    >
      {data.symbol !== "others" && (
        <>
          <div className="flex items-center gap-2 mb-2">
            <div className="h-6 w-6 flex-shrink-0 rounded-full overflow-hidden grid place-content-center">
              <img src={data.image} alt={`${data.name} logo`} />
            </div>
            <div className="flex items-center gap-1 font-medium">
              {data.name}
              <span className="font-body-xs text-on-surface-body-varient-lowest">
                {data.symbol.toUpperCase()}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-20 justify-between mb-1">
            <span className="text-on-surface-body-varient-low">Price</span>
            <div className={`flex gap-2`}>
              <div className="text-on-surface-body font-medium">
                {formatCurrency(data.currentPrice!)}
              </div>
              <div
                className={`${getCellColor(
                  data.change_percentage_24h!
                )} text-white px-1 rounded font-body-xs `}
              >
                <Percentage
                  percentage={data.change_percentage_24h!}
                  currentColor
                />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-on-surface-body-varient-low text-nowrap">
              Market Cap
            </span>

            <div className="text-on-surface-body font-medium">
              ${toLocaleString(data.market_cap!, 0, 0)}
            </div>
          </div>
          <div className="flex items-center gap-20 justify-between">
            <span className="text-on-surface-body-varient-low text-nowrap">
              Volume (24h)
            </span>

            <div className="text-on-surface-body font-medium">
              ${toLocaleString(data.total_volume!, 0, 0)}
            </div>
          </div>
        </>
      )}
      {data.symbol === "others" && (
        <div className="w-[262px]">
          <strong className="font-semibold">OTHERS</strong> dominance represents
          the dominance of all coins excluding top 10
        </div>
      )}
    </div>
  );
};

export default HeatmapTooltip;
