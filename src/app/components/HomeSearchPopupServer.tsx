import { getCoinsListFacade, getTrendingData } from "@/lib/coinGecko";
import React from "react";

import HomeSearchPopup from "./HomeSearchPopup";
HomeSearchPopup;

const HomeSearchPopupServer = async () => {
  const trendingData = getTrendingData();
  const { coinList } = await getCoinsListFacade("");

  const awaitedTrendingData = await trendingData;

  if (awaitedTrendingData.error) throw awaitedTrendingData.error;

  const resolvedTrendingData = awaitedTrendingData.data!;

  return (
    <HomeSearchPopup trendingData={resolvedTrendingData} coinList={coinList} />
  );
};

export default HomeSearchPopupServer;
