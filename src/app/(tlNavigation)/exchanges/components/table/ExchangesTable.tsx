"use client";
import {
  PaginatedExchangeData,
  RelevantExhangeData,
} from "@/lib/coinMarketCap";
import { formatCompactNumber } from "@/utils/numbers";
import React from "react";
import { MdOpenInNew } from "react-icons/md";

type ExchangesTableProps = {
  data: PaginatedExchangeData[];
  perPage: number;
  page: number;
};

const ExchangesTable = ({ data }: ExchangesTableProps) => {
  return (
    <div
      aria-live="polite"
      onScroll={(e) => {
        if (e.currentTarget.scrollLeft > 0) {
          document
            .querySelectorAll(".shadow-right")
            .forEach((element) => element.classList.remove("hidden"));
        } else {
          document
            .querySelectorAll(".shadow-right")
            .forEach((element) => element.classList.add("hidden"));
        }
      }}
      className="overflow-x-auto max-w-full mx-3 lg:mx-6"
    >
      <table className="tabular-font font-body-s exchange-table">
        <caption className="off-screen">Exchanges</caption>
        <colgroup>
          <col className="min-w-10" />
          <col className="min-w-[120px] sm:min-w-[200px] lg:min-w-[300px] js-dynamic-column" />
          <col />
          <col />
          <col />
          <col />
          <col />
          <col />
        </colgroup>
        <thead>
          <tr>
            <th>#</th>
            <th>
              Name
              <div className="shadow-right hidden"></div>
            </th>
            <th className="text-center">Maker Fees</th>
            <th className="text-center">Taker Fees</th>
            <th className="text-end">{"Spot Volume(24h)"}</th>
            <th className="text-end">Weekly Visits</th>
            <th className="text-left">Fiats Supported</th>
            <th className="text-center">Website</th>
          </tr>
        </thead>
        <tbody>
          {data.map((exchange) => (
            <tr key={`tr_exchange_${exchange.id}`}>
              <td>{exchange.exchangeRank}</td>
              <td>
                <div className="flex items-center gap-2">
                  <div className="rounded-full overflow-hidden grid place-content-center min-w-6 max-w-6 min-h-6 max-h-6">
                    <img
                      src={exchange.logo}
                      loading="lazy"
                      width={"24px"}
                      height={"24px"}
                    />
                  </div>
                  {exchange.name}
                </div>
                <div className="shadow-right hidden"></div>
              </td>
              <td className="text-center">{exchange.maker_fee}%</td>
              <td className="text-center">{exchange.taker_fee}%</td>
              <td className="text-end">
                {exchange.spot_volume_usd > 0
                  ? formatCompactNumber(exchange.spot_volume_usd)
                  : "N/A"}
              </td>
              <td className="text-end">
                {exchange.weekly_visits > 0
                  ? formatCompactNumber(exchange.weekly_visits)
                  : "N/A"}
              </td>
              <td>
                <div className="flex items-center justify-start">
                  {exchange.fiats?.length > 3 && (
                    <div className="flex flex-col">
                      <div className="w-max">
                        {exchange.fiats[0]}, {exchange.fiats[1]},{" "}
                        {exchange.fiats[2]}
                      </div>
                      <div className="font-body-xs text-on-surface-body-varient-lowest mt-1">
                        + {exchange.fiats.length - 3} more
                      </div>
                    </div>
                  )}
                  {exchange.fiats?.length < 3 && exchange.fiats?.length > 0 && (
                    <>
                      <div>{exchange.fiats.join()}</div>
                    </>
                  )}
                  {!exchange.fiats?.length && (
                    <div className="text-start w-full">--</div>
                  )}
                </div>
              </td>
              <td>
                <a
                  className="font-medium text-primary flex gap-1 items-center"
                  href={exchange.urls.website[0]}
                >
                  Visit <MdOpenInNew size={18} />
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ExchangesTable;
