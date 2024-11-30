import { CryptoTableContext } from "@/app/context/CryptoTableContext";
import { RelevantCoinListDataType } from "@/lib/coinGecko";
import React, { Dispatch, SetStateAction, useContext } from "react";
import Watchlist, { Favorites } from "./WatchlistTable";

const WatchlistTableMemoWrapper = ({
  data,
  favorites,
  setFavorites,
}: {
  data: RelevantCoinListDataType[];
  favorites: Favorites;
  setFavorites: Dispatch<SetStateAction<Favorites>>;
}) => {
  const {
    reducer: [state, dispatch],
  } = useContext(CryptoTableContext);

  return (
    <Watchlist
      favorites={favorites}
      setFavorites={setFavorites}
      initialMetrics={state.initialMetrics}
      data={data}
    />
  );
};

export default WatchlistTableMemoWrapper;
