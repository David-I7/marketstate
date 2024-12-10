import { Favorites } from "@/app/components/cryptoTable/CryptoTable";
import CryptoTableProvider from "@/app/context/CryptoTableContext";
import { WindowContext } from "@/context/WindowContext";
import useLocalStorage from "@/hooks/useLocalStorage";
import { RelevantCoinListDataType } from "@/lib/coinGecko";
import React, { useContext, useMemo, useState } from "react";
import WatchlistTableMemoWrapper from "./WatchlistTableMemoWrapper";
import WatchlistFilterChipBar from "./WatchlistFilterChipBar";
import TablePaginationClient from "@/components/pagination/TablePaginationClient";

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
  }, [FAVORITES, data]);

  const { size } = useContext(WindowContext);

  const [pageInfo, setPageInfo] = useState({
    page: 1,
    perPage: size === 640 ? 25 : size === 768 ? 50 : 100,
  });

  const handleConfirmedSelection = (perPage: number) => {
    setPageInfo({ page: 1, perPage });
  };
  const handlePageChange = (page: number) => {
    setPageInfo((prev) => ({ page, perPage: prev.perPage }));
  };

  if (watchlistData.length < 1)
    return <div className="main-max">Watchlist is empty.</div>;

  return (
    <CryptoTableProvider localStorageKey={"custom_watchlist_table"}>
      <WatchlistFilterChipBar />
      <WatchlistTableMemoWrapper
        favorites={FAVORITES}
        setFavorites={setFavorites}
        data={watchlistData.slice(
          pageInfo.page * pageInfo.perPage - pageInfo.perPage,
          pageInfo.page * pageInfo.perPage
        )}
      />
      <TablePaginationClient
        handlePageChange={handlePageChange}
        handlePerPageChange={handleConfirmedSelection}
        totalResults={watchlistData.length}
        PAGE={pageInfo.page}
        PER_PAGE={pageInfo.perPage}
      />
    </CryptoTableProvider>
  );
};

export default WatchlistTableState;
