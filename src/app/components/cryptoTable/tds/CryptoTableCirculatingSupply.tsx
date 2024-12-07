"use client";
import ProgressBar from "@/components/ProgressBar";
import React, { Suspense, useEffect, useState } from "react";
import { DynamicTDProps } from "@/data/table/cryptoTable";
import TooltipContainer from "@/components/TooltipContainer";
import { lazy } from "react";

const CirculatingSupplyTooltip = lazy(
  () => import("./CirculatingSupplyTooltip")
);

const CryptoTableCirculatingSupply = ({
  coin,
  inRangeLarge,
}: DynamicTDProps) => {
  const toolTipId = `circulating_supply_tooltip_for_${coin.name}`;
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const toggleVisibility = () => {
    setIsOpen(!isOpen);
  };

  if (coin.circulating_supply === 0)
    return <td className="text-right">0 {coin.symbol.toUpperCase()}</td>;

  return (
    <td className="">
      <div className="text-right flex flex-col justify-center items-end gap-1 relative">
        {inRangeLarge ? (
          <>
            <TooltipContainer
              style={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
                textAlign: "end",
                gap: "4px",
              }}
              toolTip={
                <Suspense fallback={<></>}>
                  <CirculatingSupplyTooltip coin={coin} tooltipId={toolTipId} />
                </Suspense>
              }
              toggleVisibility={toggleVisibility}
              tooltipId={toolTipId}
              isOpen={isOpen}
            >
              <ProgressBar
                symbol={coin.symbol}
                circulatingSupply={coin.circulating_supply}
                maxSupply={coin.max_supply}
                compact={false}
              />
            </TooltipContainer>
          </>
        ) : (
          <ProgressBar
            symbol={coin.symbol}
            circulatingSupply={coin.circulating_supply}
            maxSupply={coin.max_supply}
          />
        )}
      </div>
    </td>
  );
};

export default CryptoTableCirculatingSupply;
