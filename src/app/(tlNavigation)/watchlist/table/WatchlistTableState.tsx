import { Favorites } from "@/app/components/cryptoTable/CryptoTable";
import CryptoTableProvider from "@/app/context/CryptoTableContext";
import TablePagination from "@/components/pagination/TablePagination";
import { WindowContext } from "@/context/WindowContext";
import useLocalStorage from "@/hooks/useLocalStorage";
import { RelevantCoinListDataType } from "@/lib/coinGecko";
import React, { useContext, useMemo } from "react";
import WatchlistTableMemoWrapper from "./WatchlistTableMemoWrapper";
import WatchlistFilterChipBar from "./WatchlistFilterChipBar";
import { validateWatchlistRequest } from "@/utils/validation";
import { useSearchParams } from "next/navigation";

const WatchlistTableState = ({
  data,
}: {
  data: RelevantCoinListDataType[];
}) => {
  const [FAVORITES, setFavorites] = useLocalStorage(
    "favorites",
    {} as Favorites
  );
  const watchlistData = useMemo(() => {
    const watchlist: RelevantCoinListDataType[] = [];
    data.forEach((coin) => {
      if (FAVORITES[coin.id]) {
        watchlist.push(coin);
      }
    });
    return watchlist;
  }, [FAVORITES]);


  const searchParams = useSearchParams();
  const { deviceType, size } = useContext(WindowContext);
  const { PAGE, PER_PAGE } = validateWatchlistRequest(
    searchParams.get("page"),
    searchParams.get("per_page"),
    deviceType,
    watchlistData.length
  );


  if (watchlistData.length < 1)
    return <div className="main-max">Watchlist is empty.</div>;

  return (
    <CryptoTableProvider localStorageKey={"custom_watchlist_table"}>
      <WatchlistFilterChipBar />
      <WatchlistTableMemoWrapper
        favorites={FAVORITES}
        setFavorites={setFavorites}
        data={watchlistData.slice(PAGE * PER_PAGE - PER_PAGE, PAGE * PER_PAGE)}
      />
      <TablePagination
        deviceTypeWidth={size}
        PAGE={PAGE}
        PER_PAGE={PER_PAGE}
        totalResults={watchlistData.length}
      />
    </CryptoTableProvider>
  );
};

export default WatchlistTableState;
