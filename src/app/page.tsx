import { Suspense } from "react";
import FearAndGreed from "./components/FearAndGreed";
import GlobalMetadata from "@/layout/GlobalMetadata";
import getFearAndGreed from "@/lib/alternative_me";
import { getGolbalMetadata } from "@/lib/coinMarketCap";
import getOrSetCache from "@/services/redisDataAccess";
import { CACHE_KEYS } from "@/data/api";

export default function Home() {
  // const fearAndGreedData = getOrSetCache(
  //   CACHE_KEYS.fearAndGreed,
  //   getFearAndGreed
  // );
  const globalMetadata = getOrSetCache(
    CACHE_KEYS.globalMetadata,
    getGolbalMetadata
  );
  return (
    <>
      {/* <Suspense fallback={"Loading..."}>
        <FearAndGreed res={fearAndGreedData} />
      </Suspense> */}
      <Suspense fallback={"Loading..."}>
        <GlobalMetadata res={globalMetadata} />
      </Suspense>
    </>
  );
}
