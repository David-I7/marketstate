import { NetworkReqTrendingData } from "@/lib/coinGecko";
import TrendingCoins from "./TrendingCoins";
import HighlightsSizeWrapper from "./HighlightsSizeWrapper";
import HighlightsContainer from "./HighlightsContainer";

const TrendingCoinsWrapper = async ({
  res,
}: {
  res: Promise<NetworkReqTrendingData>;
}) => {
  const awaitedRes = await res;
  if (awaitedRes.error) throw awaitedRes.error;

  const data = awaitedRes.data!;

  return (
    <HighlightsSizeWrapper startSize={1024} endSize={Number.POSITIVE_INFINITY}>
      <HighlightsContainer className="hidden lg:block">
        <TrendingCoins data={data} />;
      </HighlightsContainer>
    </HighlightsSizeWrapper>
  );
};

export default TrendingCoinsWrapper;
