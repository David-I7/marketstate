import { getCoinList } from "@/lib/coinGecko";
import { CACHE_KEYS } from "@/data/api";
import getOrSetCache from "@/services/redisDataAccess";

export default async function CryptoTable() {
  const { data, error } = await getOrSetCache(CACHE_KEYS.coinList, getCoinList);
  if (error) throw error;

  return <div>{JSON.stringify(data)}</div>;
}
