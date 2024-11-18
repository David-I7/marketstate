import { CACHE_KEYS } from "@/data/api";
import { getExchangeData, getExchangeIDs } from "@/lib/coinMarketCap";
import getOrSetCache from "@/services/redisDataAccess";
import { wait } from "@/utils/devUtlis";
import ExchangeTableState from "./ExchangeTableState";

type ExchangesTableData = { perPage: number; page: number };

const ExchangesTableData = async ({ perPage, page }: ExchangesTableData) => {
  // await wait(1000);
  const exchangeIdsPromise = getOrSetCache(
    CACHE_KEYS.exchangeIds,
    getExchangeIDs
  ); //change, we need to update this on a daily
  const awaitedExchangeIds = await exchangeIdsPromise;
  if (awaitedExchangeIds.error) throw awaitedExchangeIds.error;
  const exchangeIds = awaitedExchangeIds.data!;

  const exchangeDataPromise = getOrSetCache(
    `${CACHE_KEYS.exchangeData}page=${page}&perPage=${perPage}`,
    () => getExchangeData(exchangeIds, perPage, page)
  );
  const awaitedExchangeData = await exchangeDataPromise;
  if (awaitedExchangeData.error) throw awaitedExchangeData.error;
  const exchangeData = awaitedExchangeData.data!;
  console.log(exchangeData);

  return <ExchangeTableState data={exchangeData} />;
};

export default ExchangesTableData;
