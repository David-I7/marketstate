import { RelevantCoinListDataType } from "@/lib/coinGecko";
import SortArrow from "@/components/SortArrow";
import { shellSort } from "@/utils/performance";
import {
  memo,
  MouseEvent,
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  lazy,
  Suspense,
  useEffect,
  Dispatch,
  SetStateAction,
} from "react";

import CryptoTableRow from "@/app/components/cryptoTable/CryptoTableRow";
import { TableTHLookup } from "@/data/table/cryptoTable";
import { useWindowSizeSsrFalse } from "@/hooks/useWindowSize";
import { useRouter } from "next/navigation";
import DismissableSnackBar from "@/components/DismissibleSnackBar";

const SnackBar = lazy(() => import("@/components/SnackBar"));

export type Favorites = Record<string, string>;

type WatchlistProps = {
  data: RelevantCoinListDataType[];
  initialMetrics: string[];
  favorites: Favorites;
  setFavorites: Dispatch<SetStateAction<Favorites>>;
};

type SortOrder = {
  field: keyof RelevantCoinListDataType;
  order: "asc" | "desc";
};

const Watchlist = memo(
  ({
    data,
    initialMetrics,
    favorites: FAVORITES,
    setFavorites: setFAVORITES,
  }: WatchlistProps) => {
    const [sortOrder, setSortOrder] = useState<SortOrder>({
      field: "market_cap_rank",
      order: "asc",
    }); //default order
    const inRangeLarge = useWindowSizeSsrFalse(Number.POSITIVE_INFINITY, 1024);

    const tableRef = useRef<HTMLTableElement>(null);
    //const tableHeadRef = useRef<HTMLTableSectionElement>(null);

    const router = useRouter();
    const handleNavClick = (coinID: string) => {
      router.push(`/currencies/${coinID}`);
    };

    useEffect(() => {
      if (sortOrder.order === "asc" && sortOrder.field === "market_cap_rank")
        return;
      setSortOrder({
        field: "market_cap_rank",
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

    const [snackBar, setSnackBar] = useState({
      visible: false,
      message: "",
      coinId: "",
      coinName: "",
    });
    const onClose = useCallback(
      () =>
        setSnackBar({ visible: false, message: "", coinId: "", coinName: "" }),
      [snackBar]
    );
    const undo = useCallback(
      (key: string, value: string) => {
        if (FAVORITES[key]) {
          delete FAVORITES[key];
          setFAVORITES({ ...FAVORITES });
        } else {
          FAVORITES[key] = value;
          setFAVORITES({ ...FAVORITES });
        }
        onClose();
      },

      [snackBar]
    );

    const handleFavoritesChange = <T,>(
      e: MouseEvent<T>,
      key: string,
      coinName: string
    ) => {
      e.stopPropagation();
      if (FAVORITES[key]) {
        delete FAVORITES[key];
        setFAVORITES({ ...FAVORITES });
        setSnackBar({
          visible: true,
          message: `Removed ${coinName} from your watchlist`,
          coinId: key,
          coinName,
        });
      } else {
        FAVORITES[key] = coinName;
        setFAVORITES({ ...FAVORITES });
        setSnackBar({
          visible: true,
          message: `Added ${coinName} to your watchlist`,
          coinId: key,
          coinName,
        });
      }
    };

    const handleClick = (field: keyof (typeof data)[0]) => {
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

    return (
      <>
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
            className={`tabular-font font-body-s crypto-table`}
          >
            <caption className="off-screen">Your Watchlist</caption>
            <colgroup>
              <col className="min-w-10" />
              <col className="" />
              <col className="min-w-[120px] sm:min-w-[200px] lg:min-w-[300px] js-dynamic-column" />
              <col className="" />
              {initialMetrics.map((metric) => (
                <col key={`dynamic_col_${metric}`} />
              ))}
            </colgroup>
            <thead className="top-0 bg-surface-container-lowest z-[11]">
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
                {initialMetrics.map((metric, index) => {
                  const TH = TableTHLookup.get(metric)!;

                  return (
                    <TH
                      key={`dynamic_th_${index}`}
                      handleClick={handleClick}
                      sortOrder={sortOrder}
                    />
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {data.map((coin) => {
                return (
                  <CryptoTableRow
                    validCoinIds={FAVORITES}
                    handleNavClick={handleNavClick}
                    inRangeLarge={inRangeLarge}
                    initialMetrics={initialMetrics}
                    handleFavoritesChange={handleFavoritesChange}
                    favorites={FAVORITES}
                    key={`tr_${coin.id}`}
                    coin={coin}
                  />
                );
              })}
            </tbody>
          </table>
          {snackBar.visible && (
            <Suspense fallback={<></>}>
              <DismissableSnackBar
                mapkey={snackBar.coinId}
                value={snackBar.coinName}
                undo={undo}
                dismissSnackbar={onClose}
                message={snackBar.message}
              />
            </Suspense>
          )}
        </div>
      </>
    );
  }
);

Watchlist.displayName = "Watchlist";

export default Watchlist;
