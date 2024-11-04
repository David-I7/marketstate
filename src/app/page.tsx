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
import WindowProvider from "@/context/WindowContext";
import HomeProvider from "@/context/HomeContext";
import { validatePerPage, validatePage } from "@/utils/validation";

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function Home({ searchParams }: Props) {
  const sParams = await searchParams;
  const h = await headers();
  const cua = h.get("user-agent")!;
  const ua = new UAParser(cua);
  const device = ua.getDevice();

  const deviceType =
    device.type === "mobile"
      ? "mobile"
      : device.type === "tablet" || (device.type === undefined && device.vendor)
      ? "tablet"
      : "pc";

  const PER_PAGE = sParams["per_page"];
  const PAGE = sParams["page"];

  console.log(PER_PAGE, PAGE);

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
    <HomeProvider perPage="1" page="1">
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
