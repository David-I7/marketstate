import FilterChipBar from "../../components/FilterChipBar";
import { getCoinList } from "@/lib/coinGecko";
import CryptoTableState from "./CryptoTableState";
import getOrSetCache from "@/services/redisDataAccess";
import { CACHE_KEYS } from "@/data/api";

const CryptoCurrencies = async ({
  page,
  perPage,
  category,
}: {
  page: number;
  perPage: number;
  category: string;
}) => {
  const coinList = getOrSetCache(
    `${CACHE_KEYS.coinList}page=${page}&per_page=${perPage}${category}`,
    () => getCoinList(page.toString(), perPage.toString(), category)
  );

  const awaitedRes = await coinList;
  if (awaitedRes.error) throw awaitedRes.error;

  return (
    <section className="mt-6">
      <h2 className="off-screen">CryptoCurrencies</h2>
      <FilterChipBar />
      <CryptoTableState data={awaitedRes.data!} />
    </section>
  );
};

export default CryptoCurrencies;
