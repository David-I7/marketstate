import { CACHE_KEYS } from "@/data/api";
import { getCoinsListFacade, getTrendingData } from "@/lib/coinGecko";
import getOrSetCache from "@/services/redisDataAccess";
import React from "react";

import { lazy } from "react";
const HomeSearchPopup = lazy(() => import("./HomeSearchPopup"));

const HomeSearchPopupServer = async () => {
  const trendingData = getOrSetCache(CACHE_KEYS.trending, getTrendingData);
  const { coinList } = await getCoinsListFacade("");

  const awaitedTrendingData = await trendingData;

  if (awaitedTrendingData.error) throw awaitedTrendingData.error;

  const resolvedTrendingData = awaitedTrendingData.data!;

  return (
    <HomeSearchPopup trendingData={resolvedTrendingData} coinList={coinList} />
  );
};

export default HomeSearchPopupServer;
