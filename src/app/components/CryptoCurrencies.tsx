import CryptoTable from "./CryptoTable";
import FilterChipBar from "./FilterChipBar";
import { NetworkReqCoinList } from "@/lib/coinGecko";
import TablePagination from "@/components/TablePagination";

const CryptoCurrencies = async ({
  res,
}: {
  res: Promise<NetworkReqCoinList>;
}) => {
  const awaitedRes = await res;
  if (awaitedRes.error) throw awaitedRes.error;

  const DEFAULT_TOTAL_RESULTS = 250;

  return (
    <section>
      <h2>CryptoCurrencies</h2>
      <FilterChipBar />
      <CryptoTable data={awaitedRes.data!} />
      <TablePagination totalResults={500} />
    </section>
  );
};

export default CryptoCurrencies;
