import type { GlobalMetadata } from "@/lib/coinMarketCap";
import { NetworkReqReturnType } from "@/interfaces/networkReq";

type Props = {
  res: Promise<NetworkReqReturnType<GlobalMetadata>>;
};

const GlobalMetadata = async ({ res }: Props) => {
  const awaitedRes = await res;
  if (awaitedRes.error) throw awaitedRes.error;
  const {
    data: { data },
  } = awaitedRes as Required<NetworkReqReturnType<GlobalMetadata>>;

  return (
    <section className="flex">
      <p>Coins: {data?.total_cryptocurrencies} </p>
      <p>Exchanges: {data?.active_exchanges}</p>
      <p>Market Cap: {data?.quote.USD.total_market_cap}</p>
      <p>24h Vol: {data?.quote.USD.total_volume_24h}</p>
      <p>
        Dominance: BTC{data?.btc_dominance} ETH{data?.eth_dominance}
      </p>
    </section>
  );
};

export default GlobalMetadata;
