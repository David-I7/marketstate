import { NetworkReqTrendingData } from "@/lib/coinGecko";
import TrendingCarousel from "./TrendingCarousel";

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
      <TrendingCarousel data={awaitedRes.data!} />
    </>
  );
};

export default TrendingCarouselWrapper;
