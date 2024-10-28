import CryptoTable from "./CryptoTable";
import FilterChipBar from "./FilterChipBar";
import { NetworkReqCoinList } from "@/lib/coinGecko";

const CryptoCurrencies = async ({
  res,
}: {
  res: Promise<NetworkReqCoinList>;
}) => {
  const awaitedRes = await res;
  if (awaitedRes.error) throw awaitedRes.error;

  return (
    <section>
      <h2>CryptoCurrencies</h2>
      <FilterChipBar />
      <CryptoTable data={awaitedRes.data!} />
    </section>
  );
};

export default CryptoCurrencies;
