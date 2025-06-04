import {
  formatCompactNumber,
  formatCurrency,
  formatPercentage,
  toLocaleString,
} from "@/utils/numbers";
import React from "react";
import { PaginatedCoinMarkets } from "./CoinMarketsTableState";
import { RelevantCoinData } from "@/lib/coinGecko";
import { MdOpenInNew } from "react-icons/md";
import Link from "next/link";

const MarketsTableRow = React.memo(
  ({
    exchange,
    coinData,
  }: {
    exchange: PaginatedCoinMarkets[0];
    coinData: RelevantCoinData;
  }) => {
    return (
      <>
        <tr>
          <td>{exchange.market_rank}</td>
          <td>
            {exchange.market.name}
            <div className="shadow-right hidden"></div>
          </td>
          <td>
            <Link
              prefetch={false}
              href={`${exchange.trade_url}`}
              target="_blank"
              className="font-medium text-primary flex items-center justify-center gap-1"
            >
              {`${exchange.base}/${exchange.target}`}
              <MdOpenInNew size={18} />
            </Link>
          </td>
          <td>
            <div className="flex justify-end">
              {formatCurrency(exchange.last)}
            </div>
          </td>
          <td>
            <div className="flex flex-col items-end gap-1">
              <div className="lg:hidden">
                {formatCompactNumber(exchange.converted_volume.usd)}
              </div>
              <div className="hidden lg:block">
                ${toLocaleString(exchange.converted_volume.usd, 0, 0)}
              </div>
              <div className="font-body-xs text-on-surface-body-varient-lowest">
                {formatCompactNumber(
                  Math.floor(
                    exchange.converted_volume.usd /
                      coinData.market_data.current_price.usd
                  ),
                  coinData.symbol.toUpperCase()
                )}
              </div>
            </div>
          </td>
          <td>
            <div className="text-center pl-3">
              {formatPercentage(exchange.bid_ask_spread_percentage)}%
            </div>
          </td>
          <td>
            <div className="flex items-center justify-center">
              <div
                className={`${
                  exchange.trust_score === "green"
                    ? "bg-price-increasing"
                    : exchange.trust_score === "yellow"
                    ? "bg-yellow"
                    : "bg-price-decreasing"
                } h-4 w-4 rounded-full`}
              ></div>
            </div>
          </td>
        </tr>
      </>
    );
  }
);

MarketsTableRow.displayName = "MarketsTableRow";

export default MarketsTableRow;
