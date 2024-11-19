import { getPaginatedExchangeData } from "@/lib/coinMarketCap";
import ExchangeTableState from "./ExchangeTableState";

type ExchangesTableData = { perPage: number; page: number };

const ExchangesTableData = async ({ perPage, page }: ExchangesTableData) => {
  const { paginatedExchangeData, totalResults } =
    await getPaginatedExchangeData(page, perPage);

  return (
    <ExchangeTableState
      totalResults={totalResults}
      perPage={perPage}
      page={page}
      data={paginatedExchangeData}
    />
  );
};

export default ExchangesTableData;
