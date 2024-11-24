import { getTrendingData } from "@/lib/coinGecko";
import HighlightsContainer from "./HighlightsContainer";
import FearAndGreed from "./fng/FearAndGreed";
import { Suspense } from "react";
import getFearAndGreed from "@/lib/alternative_me";
import getOrSetCache from "@/services/redisDataAccess";
import { CACHE_KEYS } from "@/data/api";
import DynamicHighlights from "./DynamicHighlights";
import FearAndGreedSkeleton from "@/components/skeleton/FearAndGreedSkeleton";
import TrendingHighlightsSkeleton from "@/components/skeleton/TrendingHighlightsSkeleton";

const TrendingHighlights = async () => {
  const fearAndGreedData = getOrSetCache(
    CACHE_KEYS.fearAndGreed,
    getFearAndGreed
  );
  const trendingData = getOrSetCache(CACHE_KEYS.trending, getTrendingData);

  return (
    <section className="main-max">
      <h1 className="mb-4">Highlights</h1>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Suspense fallback={<TrendingHighlightsSkeleton />}>
          <DynamicHighlights res={trendingData} />
        </Suspense>

        <HighlightsContainer style={{ overflow: "visible" }}>
          <Suspense fallback={<FearAndGreedSkeleton />}>
            <FearAndGreed res={fearAndGreedData} />
          </Suspense>
        </HighlightsContainer>
      </div>
    </section>
  );
};

export default TrendingHighlights;
