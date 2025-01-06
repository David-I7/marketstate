import { RelevantCoinListDataType } from "@/lib/coinGecko";
import { formatCurrency, formatPercentage } from "@/utils/numbers";
import { getTooltipPostion } from "@/utils/tooltip";
import React, { useEffect, useRef } from "react";

const CirculatingSupplyTooltip = ({
  tooltipId,
  coin,
}: {
  tooltipId: string;
  coin: RelevantCoinListDataType;
}) => {
  const fillPercentage = coin.circulating_supply / coin.max_supply;
  const widthPercentage = fillPercentage * 100;

  const tooltipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tooltipRefCurrent = tooltipRef.current!;
    if (!tooltipRefCurrent) {
      return;
    }

    const tooltipParent = tooltipRefCurrent.parentElement!;
    const tableRefParent = document.querySelector(".crypto-table")
      ?.parentElement as HTMLDivElement;

    const handleTooltipPosition = () => {
      const toolTipPostion = tooltipRefCurrent.getBoundingClientRect();
      const parentPostion = tooltipParent.getBoundingClientRect();
      const tableRefParentPostion = tableRefParent.getBoundingClientRect();
      const inset = getTooltipPostion(
        toolTipPostion,
        parentPostion,
        tableRefParentPostion.width + tableRefParentPostion.left,
        tableRefParentPostion.height + tableRefParentPostion.top
      );

      tooltipRefCurrent.style.inset = inset;
    };
    handleTooltipPosition();
    tableRefParent.addEventListener("wheel", handleTooltipPosition);
    return () => {
      tableRefParent.removeEventListener("wheel", handleTooltipPosition);
    };
  }, []);

  if (fillPercentage > 1) return;

  return (
    <div
      ref={tooltipRef}
      id={tooltipId}
      className="absolute z-40 font-body-xs text-on-surface-body-varient-lowest w-max flex flex-col px-3 py-2 rounded-lg shadow-level-2 bg-surface-container-lowest"
    >
      <div className="mb-[2px]  flex items-center justify-between">
        Percentage
        <span className="text-on-surface-body font-medium">
          {formatPercentage(widthPercentage)}%
        </span>
      </div>
      <div className="mt-1 flex min-h-1 max-h-1 rounded-full w-full bg-surface-container-low">
        <div
          style={{ width: `${widthPercentage.toFixed(0)}%` }}
          className={`bg-surface-container-high min-h-full rounded-full`}
        ></div>
      </div>
      <div className="mt-4 mb-1 flex items-center justify-between text-nowrap gap-8">
        Circulating Supply{" "}
        <span className="text-on-surface-body font-medium">
          {formatCurrency(
            coin.circulating_supply,
            coin.symbol.toUpperCase(),
            0,
            0
          )}
        </span>
      </div>
      <div className="flex items-center justify-between text-nowrap">
        Max Supply{" "}
        <span className="text-on-surface-body font-medium">
          {formatCurrency(coin.total_supply, coin.symbol.toUpperCase(), 0, 0)}
        </span>
      </div>
    </div>
  );
};

export default CirculatingSupplyTooltip;
