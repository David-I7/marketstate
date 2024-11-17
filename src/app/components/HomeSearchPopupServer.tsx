import { CACHE_KEYS } from "@/data/api";
import { getCoinList, getTrendingData } from "@/lib/coinGecko";
import getOrSetCache from "@/services/redisDataAccess";
import React from "react";

import { lazy } from "react";
const HomeSearchPopup = lazy(() => import("./HomeSearchPopup"));

const HomeSearchPopupServer = async ({
  perPage,
  page,
  category,
}: {
  perPage: number;
  page: number;
  category: string;
}) => {
  const trendingData = getOrSetCache(CACHE_KEYS.trending, getTrendingData);
  const coinList = getOrSetCache(
    `${CACHE_KEYS.coinList}page=${page}&per_page=${perPage}${category}`,
    () => getCoinList(page.toString(), perPage.toString(), category)
  );

  const awaitedTrendingData = await trendingData;
  const awaitedCoinList = await coinList;

  if (awaitedTrendingData.error) throw awaitedTrendingData.error;
  if (awaitedCoinList.error) throw awaitedCoinList.error;

  const resolvedTrendingData = awaitedTrendingData.data!;
  const resolvedCoinList = awaitedCoinList.data!;

  return (
    <HomeSearchPopup
      trendingData={resolvedTrendingData}
      coinList={resolvedCoinList}
    />
  );
};

export default HomeSearchPopupServer;
