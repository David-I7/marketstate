import { CACHE_KEYS } from "@/data/api";
import { getCoinList } from "@/lib/coinGecko";
import getOrSetCache from "@/services/redisDataAccess";
import React from "react";
import WatchlistDynamicImport from "./WatchlistDynamicImport";
import WindowProvider from "@/context/WindowContext";

const WatchlistTableData = async () => {
  const { data, error } = await getOrSetCache(
    `${CACHE_KEYS.coinList}category=`,
    getCoinList
  );
  if (error) throw error;

  return (
    <WindowProvider deviceType={"pc"}>
      <WatchlistDynamicImport data={data!} />
    </WindowProvider>
  );
};

export default WatchlistTableData;
