import { getTrendingData } from "@/lib/coinGecko";
import HighlightsContainer from "./HighlightsContainer";
import FearAndGreed from "./FearAndGreed";
import { Suspense } from "react";
import getFearAndGreed from "@/lib/alternative_me";
import TrendingCoinsWrapper from "./TrendingCoinsWrapper";
import TrendingCarouselWrapper from "./TrendingCarouselWrapper";
import TrendingNftsWrapper from "./TrendingNftsWrapper";
import getOrSetCache from "@/services/redisDataAccess";
import { CACHE_KEYS } from "@/data/api";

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
        <TrendingCarouselWrapper res={trendingData} />
        <TrendingCoinsWrapper res={trendingData} />
        <TrendingNftsWrapper res={trendingData} />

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
