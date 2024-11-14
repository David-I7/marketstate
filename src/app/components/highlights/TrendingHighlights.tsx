import { getTrendingData } from "@/lib/coinGecko";
import HighlightsContainer from "./HighlightsContainer";
import FearAndGreed from "./fng/FearAndGreed";
import { Suspense } from "react";
import getFearAndGreed from "@/lib/alternative_me";
import getOrSetCache from "@/services/redisDataAccess";
import { CACHE_KEYS } from "@/data/api";
import DynamicHighlights from "./DynamicHighlights";

const TrendingHighlights = async () => {
  const fearAndGreedData = getOrSetCache(
    CACHE_KEYS.fearAndGreed,
    getFearAndGreed
  );
  const trendingData = getOrSetCache(CACHE_KEYS.trending, getTrendingData);

  return (
    <section className="px-3 lg:px-6">
      <h1 className="mb-4">Highlights</h1>
      <div className="flex flex-col gap-2 sm:flex-row">
        <DynamicHighlights res={trendingData} />
        <HighlightsContainer style={{ overflow: "visible" }}>
          <Suspense fallback={"Loading FearAndGreed..."}>
            <FearAndGreed res={fearAndGreedData} />
          </Suspense>
        </HighlightsContainer>
      </div>
    </section>
  );
};

export default TrendingHighlights;
