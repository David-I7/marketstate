import { DynamicTHProps } from "@/data/table/exchangeTable";
const ExchangeTHSupportedFiats = ({
  handleSort,
  sortOrder,
}: DynamicTHProps) => {
  return <th className="text-left">Fiats Supported</th>;
};

export default ExchangeTHSupportedFiats;
