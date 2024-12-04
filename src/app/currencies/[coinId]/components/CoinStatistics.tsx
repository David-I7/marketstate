import Percentage from "@/components/Percentage";
import { RelevantCoinData } from "@/lib/coinGecko";
import { formatCompactNumber, formatCurrency } from "@/utils/numbers";
import {
  differenceInCalendarDays,
  differenceInCalendarMonths,
  format,
} from "date-fns";
import React from "react";

const CoinStatistics = ({ coin }: { coin: RelevantCoinData }) => {
  return (
    <section className="mt-8 lg:order-1">
      <h2 className="mb-4 lg:text-xl lg:mb-1">{coin.name} Statistics</h2>
      <ul className="font-body-s">
        <li className="py-1 border-b border-outline-varient min-h-14 flex items-center justify-between">
          <div className="">Market cap</div>
          <div className="font-medium">
            ${formatCompactNumber(coin.market_data.market_cap.usd)}
          </div>
        </li>
        <li className="py-1 border-b border-outline-varient min-h-14 flex items-center justify-between">
          <div className="">Fully diluted valuation (FDV)</div>
          <div className="font-medium">
            ${formatCompactNumber(coin.market_data.fully_diluted_valuation.usd)}
          </div>
        </li>
        <li className="py-1 border-b border-outline-varient min-h-14 flex items-center justify-between">
          <div className="">Volume (24h)</div>
          <div>
            <div className="font-medium text-end leading-[1em] mt-1">
              ${formatCompactNumber(coin.market_data.total_volume.usd)}
            </div>
            <div className="font-medium font-body-xs text-on-surface-body-varient-lowest text-end">
              {formatCompactNumber(
                coin.market_data.total_volume.usd /
                  coin.market_data.current_price.usd,
                coin.symbol.toUpperCase()
              )}
            </div>
          </div>
        </li>
        <li className="py-1 border-b border-outline-varient min-h-14 flex items-center justify-between">
          <div className="">Circulating Supply</div>
          <div className="font-medium">
            {formatCompactNumber(
              coin.market_data.circulating_supply,
              coin.symbol.toUpperCase()
            )}
          </div>
        </li>
        <li className="py-1 border-b border-outline-varient min-h-14 flex items-center justify-between">
          <div className="">Max Supply</div>
          <div className="font-medium">
            {coin.market_data.max_supply_infinite ? (
              <div className="text-2xl">&infin;</div>
            ) : !coin.market_data?.max_supply ? (
              <div className="text-2xl">&infin;</div>
            ) : (
              formatCompactNumber(
                coin.market_data.max_supply,
                coin.symbol.toUpperCase()
              )
            )}
          </div>
        </li>
        <li className="py-1 border-b border-outline-varient min-h-14 flex items-center justify-between">
          <div className="">
            <div className="text-start leading-[1em] mt-1">
              All-time high (ATH)
            </div>
            <div className="text-start text-on-surface-body-varient-lowest font-body-xs">
              {format(coin.market_data.ath_date.usd, "MMM dd, y")}
              {getTimeDifference(coin.market_data.ath_date.usd)}
            </div>
          </div>
          <div>
            <div className="font-medium text-end leading-[1em] mt-1">
              {formatCurrency(coin.market_data.ath.usd)}
            </div>
            <div className="font-medium font-body-xs flex justify-end">
              <Percentage
                percentage={coin.market_data.ath_change_percentage.usd}
              />
            </div>
          </div>
        </li>
        <li className="py-1 min-h-14 flex items-center justify-between">
          <div className="">
            <div className="text-start leading-[1em] mt-1">
              All-time low (ATL)
            </div>
            <div className="text-start text-on-surface-body-varient-lowest font-body-xs">
              {format(coin.market_data.atl_date.usd, "MMM dd, y")}
              {getTimeDifference(coin.market_data.atl_date.usd)}
            </div>
          </div>
          <div>
            <div className="font-medium text-end leading-[1em] mt-1">
              {formatCurrency(coin.market_data.atl.usd)}
            </div>
            <div className="font-medium font-body-xs flex justify-end">
              <Percentage
                percentage={coin.market_data.atl_change_percentage.usd}
              />
            </div>
          </div>
        </li>
      </ul>
    </section>
  );
};

export default CoinStatistics;

function getTimeDifference(date: string): string {
  const differenceInCalendarDaysValue = Math.abs(
    differenceInCalendarDays(date, new Date())
  );

  if (differenceInCalendarDaysValue < 1) {
    const differenceInMinutesValue = Math.floor(
      (new Date().getTime() - new Date(date).getTime()) / 1000 / 60
    );

    if (differenceInMinutesValue > 1 && differenceInMinutesValue < 120) {
      return ` (${differenceInMinutesValue} minutes ago)`;
    } else if (differenceInMinutesValue >= 120) {
      return ` (${differenceInMinutesValue / 60} hours ago)`;
    } else {
      return ` just now`;
    }
  } else if (
    differenceInCalendarDaysValue > 1 &&
    differenceInCalendarDaysValue <= 28
  ) {
    return ` (${differenceInCalendarDaysValue} days ago)`;
  } else if (
    differenceInCalendarDaysValue > 28 &&
    differenceInCalendarDaysValue < 366
  ) {
    const differenceInCalendarMonthsValue = -differenceInCalendarMonths(
      date,
      new Date()
    );
    if (differenceInCalendarMonthsValue === 1) return " (1 month ago)";
    return ` (${differenceInCalendarMonthsValue} months ago)`;
  } else {
    const differenceInCalendarYearsValue = Math.round(
      differenceInCalendarDaysValue / 365
    );

    if (differenceInCalendarYearsValue === 1) return " (1 year ago)";

    return ` (${differenceInCalendarYearsValue} years ago)`;
  }
}
