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
    <section className="overflow-y-auto flex items-center h-12 md:ml-20 [@media_(min-width:980px)]:border-b [@media_(min-width:980px)]:justify-center [@media_(min-width:980px)]:h-10  border-outline-varient absolute top-14 left-0 right-0">
      <div className="flex font-body-s gap-4 items-center flex-1 max-w-[1280px] main-max ">
        <div>
          <span className="text-on-surface-body-varient-lowest pr-1 text-nowrap">
            Coins:
          </span>
          {formatCompactNumber(data.active_cryptocurrencies)}
        </div>
        <div>
          <span className="text-on-surface-body-varient-lowest pr-1 text-nowrap">
            Exchanges:
          </span>
          {data?.active_exchanges}
        </div>
        <div className="flex gap-1 items-center">
          <span className="text-on-surface-body-varient-lowest text-nowrap">
            Market Cap:
          </span>
          {formatCompactNumber(data.quote.USD.total_market_cap)}
          <Percentage
            percentage={
              data.quote.USD.total_market_cap_yesterday_percentage_change
            }
          />
        </div>
        <div className="flex gap-1 items-center">
          <span className="text-on-surface-body-varient-lowest text-nowrap">
            24h Vol:
          </span>
          {formatCompactNumber(data.quote.USD.total_volume_24h)}
          <Percentage
            percentage={
              data.quote.USD.total_volume_24h_yesterday_percentage_change
            }
          />
        </div>
        <div className="flex gap-1">
          <span className="text-on-surface-body-varient-lowest">
            Dominance:
          </span>
          <span className="text-nowrap pr-1">
            BTC {formatPercentage(data.btc_dominance)}%
          </span>
          <span className="text-nowrap">
            ETH {formatPercentage(data.eth_dominance)}%
          </span>
        </div>
      </div>
    </section>
  );
};

export default GlobalMetadata;
