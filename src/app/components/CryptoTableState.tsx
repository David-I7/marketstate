import { RelevantCoinListDataType } from "@/lib/coinGecko";
import CryptoTable from "./CryptoTable";
import TablePagination from "@/components/TablePagination";

type CryptoTableStateProps = {
  data: RelevantCoinListDataType[];
};

const CryptoTableState = ({ data }: CryptoTableStateProps) => {
  const DEFAULT_TOTAL_RESULTS = 250;

  return (
    <>
      <CryptoTable data={data} />
      <TablePagination totalResults={DEFAULT_TOTAL_RESULTS} />
    </>
  );
};

export default CryptoTableState;
