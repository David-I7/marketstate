import { NetworkReqTrendingData } from "@/lib/coinGecko";
import HighlightsContainer from "../components/HighlightsContainer";
import FearAndGreed from "../components/FearAndGreed";
import { Suspense } from "react";
import { NetworkReqFearAndGreedData } from "@/lib/alternative_me";
import TrendingCoinsWrapper from "./TrendingCoinsWrapper";
import TrendingCarouselWrapper from "./TrendingCarouselWrapper";
import TrendingNftsWrapper from "./TrendingNftsWrapper";

const TrendingHighlights = async ({
  fearAndGreedData,
  trendingData,
}: {
  trendingData: Promise<NetworkReqTrendingData>;
  fearAndGreedData: Promise<NetworkReqFearAndGreedData>;
}) => {
  return (
    <section>
      <h1 className="mb-4">Highlights</h1>
      <div className="flex flex-col gap-2 sm:flex-row">
        <TrendingCarouselWrapper res={trendingData} />
        <TrendingCoinsWrapper res={trendingData} />
        <TrendingNftsWrapper res={trendingData} />

        <HighlightsContainer>
          <Suspense fallback={"Loading FearAndGreed..."}>
            <FearAndGreed res={fearAndGreedData} />
          </Suspense>
        </HighlightsContainer>
      </div>
    </section>
  );
};

export default TrendingHighlights;
