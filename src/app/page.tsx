import { Suspense } from "react";
import GlobalMetadata from "@/layout/GlobalMetadata";
import getFearAndGreed from "@/lib/alternative_me";
import { getGolbalMetadata } from "@/lib/coinMarketCap";
import getOrSetCache from "@/services/redisDataAccess";
import { CACHE_KEYS } from "@/data/api";
import CryptoTable from "./components/CryptoTable";
import TrendingHighlights from "./components/TrendingHighlights";
import { getCoinList, getTrendingData } from "@/lib/coinGecko";
import FilterChipBar from "./components/FilterChipBar";
import CryptoCurrencies from "./components/CryptoCurrencies";
import TestRerender from "./test/components/TestRerender";

import { headers } from "next/headers";
import { UAParser } from "ua-parser-js";

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function Home() {
  // console.log(await searchParams);
  // const h = await headers();
  // const cua = h.get("user-agent")!;
  // console.log(cua);
  // const ua = new UAParser(cua);
  // console.log(ua.getResult().device);

  const fearAndGreedData = getOrSetCache(
    CACHE_KEYS.fearAndGreed,
    getFearAndGreed
  );
  const globalMetadata = getOrSetCache(
    CACHE_KEYS.globalMetadata,
    getGolbalMetadata
  );
  const coinList = getOrSetCache(CACHE_KEYS.coinList, getCoinList);
  const trendingData = getOrSetCache(CACHE_KEYS.trending, getTrendingData);
  return (
    <main className="px-3 mt-[72px]">
      <Suspense fallback={"Loading..."}>
        <GlobalMetadata res={globalMetadata} />
      </Suspense>
      <TrendingHighlights
        fearAndGreedData={fearAndGreedData}
        trendingData={trendingData}
      />

      <CryptoCurrencies res={coinList} />
      {/* <TestRerender /> */}
    </main>
  );
}
