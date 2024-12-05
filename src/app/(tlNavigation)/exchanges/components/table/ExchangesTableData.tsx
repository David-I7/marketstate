import { getExchangeDataFacade } from "@/lib/coinMarketCap";
import ExchangeTableState from "./ExchangeTableState";

const ExchangesTableData = async () => {
  const { exchangeData, exchangeIds } = await getExchangeDataFacade();

  return (
    <ExchangeTableState exchangeData={exchangeData} exchangeIds={exchangeIds} />
  );
};

export default ExchangesTableData;
