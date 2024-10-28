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
    <>
      <h1 className="my-6">Highlights</h1>
      <HighlightsContainer>
        <Suspense fallback={"Loading FearAndGreed..."}>
          <FearAndGreed res={fearAndGreedData} />
        </Suspense>
      </HighlightsContainer>
      <HighlightsContainer>
        <Suspense fallback={"Loading Trending..."}>
          <TrendingCarouselWrapper res={trendingData} />
        </Suspense>
      </HighlightsContainer>
    </>
  );
};

export default TrendingHighlights;
