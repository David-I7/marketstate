import FilterChipBar from "./FilterChipBar";
import { NetworkReqCoinList } from "@/lib/coinGecko";
import CryptoTableState from "./CryptoTableState";

const CryptoCurrencies = async ({
  res,
}: {
  res: Promise<NetworkReqCoinList>;
}) => {
  const awaitedRes = await res;
  if (awaitedRes.error) throw awaitedRes.error;

  return (
    <section className="mt-6">
      <h2 className="mb-4">CryptoCurrencies</h2>
      <FilterChipBar />
      <CryptoTableState data={awaitedRes.data!} />
    </section>
  );
};

export default CryptoCurrencies;
