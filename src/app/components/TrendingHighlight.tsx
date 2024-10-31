import { NetworkReqTrendingData } from "@/lib/coinGecko";
import TrendingCarousel from "./TrendingCarousel";

const TrendingHighlight = async ({
  res,
}: {
  res: Promise<NetworkReqTrendingData>;
}) => {
  const awaitedRes = await res;
  if (awaitedRes.error) throw awaitedRes.error;
  const data = awaitedRes.data!;

  return (
    <>
      <TrendingCarousel data={data} />
      <button></button>
    </>
  );
};

export default TrendingHighlight;
