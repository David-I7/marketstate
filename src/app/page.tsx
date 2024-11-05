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

import WindowProvider from "@/context/WindowContext";
import HomeProvider from "@/context/HomeContext";
import { validateHomeRequest } from "@/utils/validation";

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function Home({ searchParams }: Props) {
  const sParams = await searchParams;
  const h = await headers();
  const UAHeader = h.get("user-agent")!;
  const perPage = sParams["per_page"] as string;
  const page = sParams["page"] as string;

  const { deviceType, PAGE, PER_PAGE } = validateHomeRequest(
    page,
    perPage,
    UAHeader
  );

  console.log(deviceType, PAGE, PER_PAGE);

  const fearAndGreedData = getOrSetCache(
    CACHE_KEYS.fearAndGreed,
    getFearAndGreed
  );
  const globalMetadata = getOrSetCache(
    CACHE_KEYS.globalMetadata,
    getGolbalMetadata
  );
  const coinList = getOrSetCache(
    `${CACHE_KEYS.coinList}page=${PAGE}&per_page=${PER_PAGE}`,
    () => getCoinList(PAGE.toString(), PER_PAGE.toString())
  );
  const trendingData = getOrSetCache(CACHE_KEYS.trending, getTrendingData);
  return (
    <HomeProvider perPage={PER_PAGE} page={PAGE}>
      <WindowProvider deviceType={deviceType}>
        <main className="px-3 mt-[72px] mx-auto max-w-[1200px]">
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
      </WindowProvider>
    </HomeProvider>
  );
}
