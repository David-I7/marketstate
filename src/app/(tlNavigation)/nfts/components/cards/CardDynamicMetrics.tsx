import Percentage from "@/components/Percentage";
import { RelevantNFTData } from "@/lib/coinGecko";
import { formatCompactNumber, formatCurrency } from "@/utils/numbers";
import React from "react";

type CardDynamicMetricsProps = { nftData: RelevantNFTData };

const CardDynamicMetrics = ({ nftData }: CardDynamicMetricsProps) => {
  return (
    <div className="flex flex-col gap-1 px-2 mt-4 pb-2">
      <div className="flex gap-1">
        <div className="h-20 rounded-lg flex-1 flex flex-col items-center gap-1 justify-center bg-surface-container-low">
          <div className="font-body-s">Sales {"(24h)"}</div>
          <div className="font-body-xs">
            <div className="font-body-l font-medium text-center">
              {nftData.one_day_sales}
            </div>
            <Percentage
              percentage={nftData.one_day_sales_24h_percentage_change}
            />
          </div>
        </div>
        <div className="h-20 rounded-lg flex-1 flex flex-col items-center gap-1 justify-center bg-surface-container-low">
          <div className="font-body-s text-on-surface-bodyt">Market Cap</div>
          <div className="font-body-xs flex flex-col items-center">
            <div className="font-body-l font-medium text-center">
              ${formatCompactNumber(nftData.market_cap.usd)}
            </div>
            <Percentage
              percentage={nftData.market_cap_24h_percentage_change.usd}
            />
          </div>
        </div>
      </div>

      <div className="h-20 rounded-lg flex-1 flex flex-col items-center gap-1 justify-center bg-surface-container-low">
        <div className="font-body-s text-on-surface-body">Floor Price</div>
        <div className="font-body-xs flex flex-col items-center">
          <div className="font-body-l font-medium text-center">
            {formatCurrency(
              nftData.floor_price.native_currency,
              nftData.native_currency_symbol.toUpperCase()
            )}
          </div>
          <Percentage
            percentage={nftData.floor_price_in_usd_24h_percentage_change}
          />
        </div>
      </div>
    </div>
  );
};

export default CardDynamicMetrics;
