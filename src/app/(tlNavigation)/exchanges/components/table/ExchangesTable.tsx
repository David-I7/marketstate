"use client";
import SortArrow from "@/components/SortArrow";
import {
  PaginatedExchangeData,
  RelevantExhangeData,
} from "@/lib/coinMarketCap";
import { formatCompactNumber, toLocaleString } from "@/utils/numbers";
import { shellSort } from "@/utils/performance";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { MdOpenInNew } from "react-icons/md";
import ExchangeTableRow from "./ExchangeTableRow";
import { TableTHLookup } from "@/data/table/exchangeTable";

type ExchangesTableProps = {
  data: PaginatedExchangeData[];
  initialMetrics: string[];
};

type SortOrder = {
  field: keyof PaginatedExchangeData;
  order: "asc" | "desc";
};

const ExchangesTable = React.memo(
  ({ data, initialMetrics }: ExchangesTableProps) => {
    const [sortOrder, setSortOrder] = useState<SortOrder>({
      field: "exchange_rank",
      order: "asc" as const,
    });

    const handleSort = (field: keyof PaginatedExchangeData) => {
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
      setSortOrder({
        field: "exchange_rank",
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
        const dynamicColumnSize =
          window.innerWidth < 640 ? 120 : window.innerWidth < 1024 ? 200 : 300;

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
            dynamicColumn.style.minWidth = `${
              dynamicColumn.offsetWidth - offset
            }px`;
          }
        }
      };
      handleTableResize();
      window.addEventListener("resize", handleTableResize);
      return () => {
        window.removeEventListener("resize", handleTableResize);
      };
    }, [initialMetrics]);

    const tableRef = useRef<HTMLTableElement>(null);
    //const tableHeadRef = useRef<HTMLTableSectionElement>(null);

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
        className="overflow-x-auto max-w-full mx-3 md:mx-6 [@media(min-width:1416px)]:mx-0"
      >
        <table
          ref={tableRef}
          className="tabular-font font-body-s exchange-table"
        >
          <caption className="off-screen">Exchanges</caption>
          <colgroup>
            <col className="min-w-10" />
            <col className="min-w-[120px] sm:min-w-[200px] lg:min-w-[300px] js-dynamic-column" />
            <col />
            <col />
            {initialMetrics.map((metric) => (
              <col key={`dynamic_col_${metric}`} />
            ))}
          </colgroup>
          <thead>
            <tr>
              <th
                onClick={() => handleSort("exchange_rank")}
                className={`cursor-pointer`}
              >
                <div className="flex items-center gap-1 justify-start">
                  #
                  <span>
                    <SortArrow
                      order={
                        sortOrder.field === "exchange_rank"
                          ? sortOrder.order
                          : "desc"
                      }
                      visible={
                        sortOrder.field === "exchange_rank" ? true : false
                      }
                    />
                  </span>
                </div>
              </th>
              <th
                onClick={() => handleSort("name")}
                className="text-left cursor-pointer"
              >
                <div className="flex items-center gap-1">
                  Name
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
              <th
                onClick={() => handleSort("maker_fee")}
                className="text-center cursor-pointer"
              >
                <div className="flex items-center gap-1 justify-center">
                  <span className="sort-arrow">
                    <SortArrow
                      order={
                        sortOrder.field === "maker_fee"
                          ? sortOrder.order
                          : "desc"
                      }
                      visible={sortOrder.field === "maker_fee" ? true : false}
                    />
                  </span>
                  Maker Fees
                </div>
              </th>
              <th
                onClick={() => handleSort("taker_fee")}
                className="text-center cursor-pointer"
              >
                <div className="flex items-center gap-1 justify-center">
                  <span className="sort-arrow">
                    <SortArrow
                      order={
                        sortOrder.field === "taker_fee"
                          ? sortOrder.order
                          : "desc"
                      }
                      visible={sortOrder.field === "taker_fee" ? true : false}
                    />
                  </span>
                  Taker Fees
                </div>
              </th>

              {initialMetrics.map((metric) => {
                const TH = TableTHLookup.get(metric)!;
                return (
                  <TH
                    key={`dynamic_exhange_table_th_${metric}`}
                    sortOrder={sortOrder}
                    handleSort={handleSort}
                  />
                );
              })}
            </tr>
          </thead>
          <tbody>
            {data.map((exchange) => (
              <ExchangeTableRow
                key={`exchange_table_row_${exchange.id}`}
                exchange={exchange}
                initialMetrics={initialMetrics}
              />
            ))}
          </tbody>
        </table>
      </div>
    );
  }
);

export default ExchangesTable;
