import { getGolbalMetadata, type GlobalMetadata } from "@/lib/coinMarketCap";
import { NetworkReqReturnType } from "@/interfaces/networkReq";
import { formatCompactNumber, formatPercentage } from "@/utils/numbers";
import Percentage from "@/components/Percentage";
import getOrSetCache from "@/services/redisDataAccess";
import { CACHE_KEYS } from "@/data/api";

const GlobalMetadata = async () => {
  const globalMetadata = getOrSetCache(
    CACHE_KEYS.globalMetadata,
    getGolbalMetadata
  );
  const awaitedRes = await globalMetadata;
  if (awaitedRes.error) throw awaitedRes.error;
  const {
    data: { data },
  } = awaitedRes as Required<NetworkReqReturnType<GlobalMetadata>>;

  return (
    <section className="flex font-body-s overflow-y-auto gap-4 h-12 items-center px-3 [@media_(min-width:892px)]:border-b [@media_(min-width:892px)]:h-10  border-outline-varient absolute top-14 left-0 right-0 max-w-[1200px] mx-auto">
      <p>
        <span className="text-on-surface-body-varient-lowest pr-1 text-nowrap">
          Coins:
        </span>
        {formatCompactNumber(data.total_cryptocurrencies)}
      </p>
      <p>
        <span className="text-on-surface-body-varient-lowest pr-1 text-nowrap">
          Exchanges:
        </span>
        {data?.active_exchanges}
      </p>
      <p className="flex gap-1 items-center">
        <span className="text-on-surface-body-varient-lowest text-nowrap">
          Market Cap:
        </span>
        {formatCompactNumber(data.quote.USD.total_market_cap)}
        <Percentage
          percentage={
            data.quote.USD.total_market_cap_yesterday_percentage_change
          }
        />
      </p>
      <p className="flex gap-1 items-center">
        <span className="text-on-surface-body-varient-lowest text-nowrap">
          24h Vol:
        </span>
        {formatCompactNumber(data.quote.USD.total_volume_24h)}
        <Percentage
          percentage={
            data.quote.USD.total_volume_24h_yesterday_percentage_change
          }
        />
      </p>
      <p className="flex gap-1">
        <span className="text-on-surface-body-varient-lowest">Dominance:</span>
        <span className="text-nowrap pr-1">
          BTC {formatPercentage(data.btc_dominance)}%
        </span>
        <span className="text-nowrap">
          ETH {formatPercentage(data.eth_dominance)}%
        </span>
      </p>
    </section>
  );
};

export default GlobalMetadata;
