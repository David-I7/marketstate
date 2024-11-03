import { NetworkReqTrendingData } from "@/lib/coinGecko";
import HighlightsContainer from "../components/HighlightsContainer";
import FearAndGreed from "../components/FearAndGreed";
import { Suspense } from "react";
import { NetworkReqFearAndGreedData } from "@/lib/alternative_me";
import TrendingCarouselWrapper from "./TrendingCarouselWrapper";

const TrendingHighlights = async ({
  fearAndGreedData,
  trendingData,
}: {
  trendingData: Promise<NetworkReqTrendingData>;
  fearAndGreedData: Promise<NetworkReqFearAndGreedData>;
}) => {
  return (
    <section>
      <h1 className="mb-6">Highlights</h1>
      <div className="flex flex-col gap-2 sm:flex-row">
        <HighlightsContainer>
          <Suspense fallback={"Loading Trending..."}>
            <TrendingCarouselWrapper res={trendingData} />
          </Suspense>
        </HighlightsContainer>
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
