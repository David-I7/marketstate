import { NetworkReqReturnType } from "@/interfaces/networkReq";
import { FearAndGreedData } from "@/lib/alternative_me";

type Props = { res: Promise<NetworkReqReturnType<FearAndGreedData>> };

const FearAndGreed = async ({ res }: Props) => {
  const awaitedRes = await res;
  if (awaitedRes.error) throw awaitedRes.error;
  const { data } = awaitedRes!;

  return <div>FearAndGreed {JSON.stringify(data)}</div>;
};

export default FearAndGreed;
