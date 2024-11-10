import { RelevantCoinListDataType } from "@/lib/coinGecko";
import SortArrow from "@/components/SortArrow";
import { shellSort } from "@/utils/performance";
import { memo, useEffect, useRef, useState } from "react";
import useLocalStorage from "@/hooks/useLocalStorage";
import CryptoTableRow from "./CryptoTableRow";
import { CRYPTO_TABLE_HEADINGS } from "@/data/table";

type Favorites = Record<string, string>;

type CryptoTableProps = {
  data: RelevantCoinListDataType[];
  initialMetrics: string[];
};

type SortOrder = {
  field: keyof RelevantCoinListDataType;
  order: "asc" | "desc";
};

const CryptoTable = memo(({ data, initialMetrics }: CryptoTableProps) => {
  const [coins, setCoins] = useState(data);
  const [sortOrder, setSortOrder] = useState<SortOrder>({
    field: "market_cap_rank",
    order: "asc",
  }); //default order

  const [FAVORITES, setFAVORITES] = useLocalStorage(
    "favorites",
    {} as Favorites
  );

  const tableRef = useRef<HTMLTableElement>(null);

  useEffect(() => {
    const handleTableResize = () => {
      const tableParent = tableRef.current!.parentElement!;
      const dynamicColumn = tableRef.current!.querySelector(
        ".js-dynamic-column"
      )! as HTMLTableColElement;

      if (tableParent.offsetWidth > tableRef.current!.offsetWidth) {
        const offset = tableParent.offsetWidth - tableRef.current!.offsetWidth;

        dynamicColumn.style.minWidth = `${
          dynamicColumn.offsetWidth + offset
        }px`;
      } else {
        dynamicColumn.style.removeProperty("min-width");
      }
    };
    handleTableResize();
    window.addEventListener("resize", handleTableResize);

    return () => window.removeEventListener("resize", handleTableResize);
  }, [initialMetrics]);

  const handleFavoritesChange = (key: string, value: string) => {
    if (FAVORITES[key]) {
      delete FAVORITES[key];
      setFAVORITES({ ...FAVORITES });
    } else {
      FAVORITES[key] = value;
      setFAVORITES({ ...FAVORITES });
    }
  };

  const handleClick = (field: keyof (typeof coins)[0]) => {
    if (sortOrder.field === field) {
      if (sortOrder.order === "asc") {
        setCoins([...shellSort(data, field, "desc")]);
        setSortOrder({ field: field, order: "desc" });
      } else {
        setCoins([...shellSort(data, field, "asc")]);
        setSortOrder({ field: field, order: "asc" });
      }
    } else if (sortOrder.field !== field) {
      setCoins([...shellSort(data, field, "desc")]);
      setSortOrder({ field: field, order: "desc" });
    }
  };

  return (
    <>
      <div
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
        className="overflow-x-auto w-full"
      >
        <table ref={tableRef} className={`tabular-font font-body-s`}>
          <caption className="off-screen">Top Cryptocurrencies Today</caption>
          <colgroup>
            <col className="min-w-10" />
            <col className="" />
            <col className="min-w-[120px] sm:min-w-[200px] lg:min-w-[300px] js-dynamic-column" />
            <col className="" />

            <col
              className={`${
                initialMetrics.includes(CRYPTO_TABLE_HEADINGS["1H%"])
                  ? ""
                  : "collapse"
              }`}
            />
            <col
              className={`${
                initialMetrics.includes(CRYPTO_TABLE_HEADINGS["24H%"])
                  ? ""
                  : "collapse"
              }`}
            />
            <col
              className={`${
                initialMetrics.includes(CRYPTO_TABLE_HEADINGS["7D%"])
                  ? ""
                  : "collapse"
              }`}
            />
            <col
              className={`${
                initialMetrics.includes(CRYPTO_TABLE_HEADINGS["MARKETCAP"])
                  ? ""
                  : "collapse"
              }`}
            />
            <col
              className={`${
                initialMetrics.includes(CRYPTO_TABLE_HEADINGS["VOLUME(24H)"])
                  ? ""
                  : "collapse"
              }`}
            />
            <col
              className={`${
                initialMetrics.includes(
                  CRYPTO_TABLE_HEADINGS["CIRCULATING_SUPPLY"]
                )
                  ? ""
                  : "collapse"
              }`}
            />
            <col
              className={`${
                initialMetrics.includes(CRYPTO_TABLE_HEADINGS["LAST_7_DAYS"])
                  ? ""
                  : "collapse"
              }`}
            />
          </colgroup>
          <thead>
            <tr className="">
              <th className=""></th>
              <th
                onClick={() => handleClick("market_cap_rank")}
                className={`text-left cursor-pointer`}
              >
                <div className="flex items-center gap-1">
                  #
                  <span>
                    <SortArrow
                      order={
                        sortOrder.field === "market_cap_rank"
                          ? sortOrder.order
                          : "desc"
                      }
                      visible={
                        sortOrder.field === "market_cap_rank" ? true : false
                      }
                    />
                  </span>
                </div>
              </th>
              <th
                onClick={() => handleClick("name")}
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
                onClick={() => handleClick("current_price")}
                className="text-right cursor-pointer"
              >
                <div className="flex items-center gap-1 justify-end">
                  <span className="sort-arrow">
                    <SortArrow
                      order={
                        sortOrder.field === "current_price"
                          ? sortOrder.order
                          : "desc"
                      }
                      visible={
                        sortOrder.field === "current_price" ? true : false
                      }
                    />
                  </span>
                  Price
                </div>
              </th>
              <th
                onClick={() =>
                  handleClick("price_change_percentage_1h_in_currency")
                }
                className="text-right cursor-pointer"
              >
                <div className="flex items-center gap-1 justify-end">
                  <span className="sort-arrow">
                    <SortArrow
                      order={
                        sortOrder.field ===
                        "price_change_percentage_1h_in_currency"
                          ? sortOrder.order
                          : "desc"
                      }
                      visible={
                        sortOrder.field ===
                        "price_change_percentage_1h_in_currency"
                          ? true
                          : false
                      }
                    />
                  </span>
                  1h%
                </div>
              </th>
              <th
                onClick={() => handleClick("price_change_percentage_24h")}
                className="text-right cursor-pointer"
              >
                <div className="flex items-center gap-1 justify-end">
                  <span className="sort-arrow">
                    <SortArrow
                      order={
                        sortOrder.field === "price_change_percentage_24h"
                          ? sortOrder.order
                          : "desc"
                      }
                      visible={
                        sortOrder.field === "price_change_percentage_24h"
                          ? true
                          : false
                      }
                    />
                  </span>
                  24h%
                </div>
              </th>
              <th
                onClick={() =>
                  handleClick("price_change_percentage_7d_in_currency")
                }
                className="text-right cursor-pointer"
              >
                <div className="flex items-center gap-1 justify-end">
                  <span className="sort-arrow">
                    <SortArrow
                      order={
                        sortOrder.field ===
                        "price_change_percentage_7d_in_currency"
                          ? sortOrder.order
                          : "desc"
                      }
                      visible={
                        sortOrder.field ===
                        "price_change_percentage_7d_in_currency"
                          ? true
                          : false
                      }
                    />
                  </span>
                  7d%
                </div>
              </th>
              <th
                onClick={() => handleClick("market_cap")}
                className="text-right cursor-pointer"
              >
                <div className="flex items-center gap-1 justify-end">
                  <span className="sort-arrow">
                    <SortArrow
                      order={
                        sortOrder.field === "market_cap"
                          ? sortOrder.order
                          : "desc"
                      }
                      visible={sortOrder.field === "market_cap" ? true : false}
                    />
                  </span>
                  Market Cap
                </div>
              </th>
              <th
                onClick={() => handleClick("total_volume")}
                className="text-right cursor-pointer"
              >
                <div className="flex items-center gap-1 justify-end">
                  <span className="sort-arrow">
                    <SortArrow
                      order={
                        sortOrder.field === "total_volume"
                          ? sortOrder.order
                          : "desc"
                      }
                      visible={
                        sortOrder.field === "total_volume" ? true : false
                      }
                    />
                  </span>
                  Volume{`(24h)`}
                </div>
              </th>
              <th className="text-right">Circulating supply</th>
              <th className="text-right">Last 7 days</th>
            </tr>
          </thead>
          <tbody>
            {data.map((coin) => {
              return (
                <CryptoTableRow
                  handleFavoritesChange={handleFavoritesChange}
                  favorites={FAVORITES}
                  key={`tr_${coin.id}`}
                  coin={coin}
                />
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
});

export default CryptoTable;
