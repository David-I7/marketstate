"use client";
import SortArrow from "@/components/SortArrow";
import { RelevantCoinData } from "@/lib/coinGecko";
import {
  formatCompactNumber,
  formatCurrency,
  formatPercentage,
  toLocaleString,
} from "@/utils/numbers";
import { shellSort } from "@/utils/performance";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { MdOpenInNew } from "react-icons/md";
import { PaginatedCoinMarkets } from "./CoinMarketsTableState";

type SortOrder = {
  field: keyof PaginatedCoinMarkets[0];
  order: "asc" | "desc";
};

const MarketsTable = ({
  data,
  coinData,
}: {
  data: PaginatedCoinMarkets;
  coinData: RelevantCoinData;
}) => {
  const [sortOrder, setSortOrder] = useState<SortOrder>({
    field: "market_rank",
    order: "asc" as const,
  });

  const handleSort = (field: keyof PaginatedCoinMarkets[0]) => {
    if (sortOrder.field === field) {
      if (sortOrder.order === "asc") {
        shellSort(data, field, "desc");
        setSortOrder({ field: field, order: "desc" });
      } else {
        shellSort(data, field, "asc");
        setSortOrder({ field: field, order: "asc" });
      }
    } else if (sortOrder.field !== field) {
      shellSort(data, field, "desc");
      setSortOrder({ field: field, order: "desc" });
    }
  };

  useEffect(() => {
    if (sortOrder.order === "asc" && sortOrder.field === "market_rank") return;
    setSortOrder({
      field: "market_rank",
      order: "asc" as const,
    });
  }, [data]);

  useLayoutEffect(() => {
    const tableParent = tableRef.current!.parentElement!;
    const table = tableRef.current!;
    const dynamicColumn = tableRef.current!.querySelector(
      ".js-dynamic-column"
    )! as HTMLTableColElement;

    const handleTableResize = () => {
      const dynamicColumnSize = 120;

      if (tableParent.offsetWidth > table.offsetWidth) {
        const offset = tableParent.offsetWidth - table.offsetWidth;

        dynamicColumn.style.minWidth = `${
          dynamicColumn.offsetWidth + offset
        }px`;
      } else if (tableParent.offsetWidth < table.offsetWidth) {
        if (dynamicColumn.offsetWidth <= dynamicColumnSize) {
          dynamicColumn.style.removeProperty("min-width");
        } else if (dynamicColumn.offsetWidth > dynamicColumnSize) {
          const offset = table.offsetWidth - tableParent.offsetWidth;
          if (dynamicColumn.offsetWidth - offset <= dynamicColumnSize) {
            dynamicColumn.style.removeProperty("min-width");
          } else {
            dynamicColumn.style.minWidth = `${
              dynamicColumn.offsetWidth - offset
            }px`;
          }
        }
      }
    };
    handleTableResize();
    window.addEventListener("resize", handleTableResize);
    return () => {
      window.removeEventListener("resize", handleTableResize);
    };
  }, []);

  const tableRef = useRef<HTMLTableElement>(null);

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
      className="overflow-x-auto max-w-full"
    >
      <table ref={tableRef} className="tabular-font font-body-s exchange-table">
        <caption className="off-screen">{coinData.name} Markets</caption>
        <colgroup>
          <col className="min-w-10" />
          <col className="min-w-[120px] js-dynamic-column" />
          <col />
          <col />
          <col />
          <col />
          <col />
        </colgroup>
        <thead>
          <tr>
            <th
              onClick={() => handleSort("market_rank")}
              className={`cursor-pointer`}
            >
              <div className="flex items-center gap-1 justify-start">
                #
                <span>
                  <SortArrow
                    order={
                      sortOrder.field === "market_rank"
                        ? sortOrder.order
                        : "desc"
                    }
                    visible={sortOrder.field === "market_rank" ? true : false}
                  />
                </span>
              </div>
            </th>
            <th
              onClick={() => handleSort("name")}
              className="text-left cursor-pointer"
            >
              <div className="flex items-center gap-1">
                Exchange
                <span>
                  <SortArrow
                    order={
                      sortOrder.field === "name" ? sortOrder.order : "desc"
                    }
                    visible={sortOrder.field === "name" ? true : false}
                  />
                </span>
                <div className="shadow-right hidden"></div>
              </div>
            </th>
            <th className="text-end">
              <div className="flex items-center gap-1 justify-center">Pair</div>
            </th>
            <th
              onClick={() => handleSort("last")}
              className="text-end cursor-pointer"
            >
              <div className="flex items-center gap-1 justify-end">
                <span className="sort-arrow">
                  <SortArrow
                    order={
                      sortOrder.field === "last" ? sortOrder.order : "desc"
                    }
                    visible={sortOrder.field === "last" ? true : false}
                  />
                </span>
                Price
              </div>
            </th>
            <th
              onClick={() => handleSort("volume")}
              className="text-center cursor-pointer"
            >
              <div className="flex items-center gap-1 justify-end">
                <span className="sort-arrow">
                  <SortArrow
                    order={
                      sortOrder.field === "volume" ? sortOrder.order : "desc"
                    }
                    visible={sortOrder.field === "volume" ? true : false}
                  />
                </span>
                Volume (24h)
              </div>
            </th>
            <th
              onClick={() => handleSort("bid_ask_spread_percentage")}
              className="text-center cursor-pointer"
            >
              <div className="flex items-center gap-1 justify-center">
                <span className="sort-arrow">
                  <SortArrow
                    order={
                      sortOrder.field === "bid_ask_spread_percentage"
                        ? sortOrder.order
                        : "desc"
                    }
                    visible={
                      sortOrder.field === "bid_ask_spread_percentage"
                        ? true
                        : false
                    }
                  />
                </span>
                Spread
              </div>
            </th>
            <th className="text-center">
              <div className="flex items-center gap-1 justify-center">
                Trust Score
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((exchange) => (
            <tr
              key={`${exchange.market.identifier}_markets_table_row_${exchange.target}`}
            >
              <td>{exchange.market_rank}</td>
              <td>
                {exchange.market.name}
                <div className="shadow-right hidden"></div>
              </td>
              <td>
                <div className="font-medium text-primary flex items-center justify-center gap-1">
                  {`${exchange.base}/${exchange.target}`}
                  <MdOpenInNew size={18} />
                </div>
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
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MarketsTable;
