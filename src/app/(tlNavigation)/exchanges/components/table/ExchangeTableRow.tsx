import { TableTDLookup } from "@/data/table/exchangeTable";
import { PaginatedExchangeData } from "@/lib/coinMarketCap";
import { formatCompactNumber, toLocaleString } from "@/utils/numbers";
import React from "react";
import { MdOpenInNew } from "react-icons/md";

type ExchangeTableRowProps = {
  exchange: PaginatedExchangeData;
  initialMetrics: string[];
};

const ExchangeTableRow = ({
  exchange,
  initialMetrics,
}: ExchangeTableRowProps) => {
  return (
    <tr key={`tr_exchange_${exchange.id}`}>
      <td className="text-start">{exchange.exchange_rank}</td>
      <td>
        <div className="flex items-center gap-2">
          <div className="rounded-full overflow-hidden grid place-content-center min-w-6 max-w-6 min-h-6 max-h-6">
            <img
              src={exchange.logo}
              loading="lazy"
              width={"24px"}
              height={"24px"}
            />
          </div>
          {exchange.name}
        </div>
        <div className="shadow-right hidden"></div>
      </td>
      <td className="text-center">
        <div className="w-full ml-3">{exchange.maker_fee}%</div>
      </td>
      <td className="text-center">
        <div className="w-full ml-3">{exchange.taker_fee}%</div>
      </td>
      {initialMetrics.map((metric) => {
        const TD = TableTDLookup.get(metric)!;
        return <TD key={`dynamic_exchange_td_${metric}`} exchange={exchange} />;
      })}
    </tr>
  );
};

export default ExchangeTableRow;
