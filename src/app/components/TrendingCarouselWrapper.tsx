import { NetworkReqTrendingData } from "@/lib/coinGecko";
import TrendingCarousel from "./TrendingCarousel";
import HighlightsSizeWrapper from "./HighlightsSizeWrapper";
import HighlightsContainer from "./HighlightsContainer";

type TrendingCarouselWrapperProps = {
  res: Promise<NetworkReqTrendingData>;
};

const TrendingCarouselWrapper = async ({
  res,
}: TrendingCarouselWrapperProps) => {
  const awaitedRes = await res;
  if (awaitedRes.error) throw awaitedRes.error;

  return (
    <>
      <HighlightsSizeWrapper startSize={0} endSize={1024}>
        <HighlightsContainer className="lg:hidden">
          <TrendingCarousel data={awaitedRes.data!} />
        </HighlightsContainer>
      </HighlightsSizeWrapper>
    </>
  );
};

export default TrendingCarouselWrapper;
