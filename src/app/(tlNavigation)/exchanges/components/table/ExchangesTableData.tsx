import { getExchangeDataFacade } from "@/lib/coinMarketCap";
import ExchangeTableState from "./ExchangeTableState";

type ExchangesTableData = { perPage: number; page: number };

const ExchangesTableData = async ({ perPage, page }: ExchangesTableData) => {
  const { exchangeData, exchangeIds } = await getExchangeDataFacade();

  return (
    <ExchangeTableState exchangeData={exchangeData} exchangeIds={exchangeIds} />
  );
};

export default ExchangesTableData;
