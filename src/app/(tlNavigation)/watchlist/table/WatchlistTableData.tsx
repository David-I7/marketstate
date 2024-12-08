import { CACHE_KEYS } from "@/data/api";
import { getCoinList } from "@/lib/coinGecko";
import getOrSetCache from "@/services/redisDataAccess";
import React from "react";
import WatchlistDynamicImport from "./WatchlistDynamicImport";
import { headers } from "next/headers";
import { getDeviceType } from "@/utils/validation";
import WindowProvider from "@/context/WindowContext";

const WatchlistTableData = async () => {
  const { data, error } = await getOrSetCache(
    `${CACHE_KEYS.coinList}category=`,
    getCoinList
  );
  if (error) throw error;
  const UAHeader = (await headers()).get("user-agent")!;
  const deviceType = getDeviceType(UAHeader);

  return (
    <WindowProvider deviceType={deviceType}>
      <WatchlistDynamicImport data={data!} />
    </WindowProvider>
  );
};

export default WatchlistTableData;
