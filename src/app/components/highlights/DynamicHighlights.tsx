import { NetworkReqTrendingData } from "@/lib/coinGecko";
import TrendingStateWrapper from "./TrendingStateWrapper";

type DynamicHighlightsProps = {
  res: Promise<NetworkReqTrendingData>;
};

const DynamicHighlights = async ({ res }: DynamicHighlightsProps) => {
  const awaitedRes = await res;
  if (awaitedRes.error) throw awaitedRes.error;
  const data = awaitedRes.data!;
  return (
    <>
      <TrendingStateWrapper data={data} />
    </>
  );
};

export default DynamicHighlights;
