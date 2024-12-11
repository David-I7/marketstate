import { TableTDLookup } from "@/data/table/exchangeTable";
import { PaginatedExchangeData } from "@/lib/coinMarketCap";
import React from "react";

type ExchangeTableRowProps = {
  exchange: PaginatedExchangeData;
  initialMetrics: string[];
};

const ExchangeTableRow = React.memo(
  ({ exchange, initialMetrics }: ExchangeTableRowProps) => {
    return (
      <tr key={`tr_exchange_${exchange.id}`}>
        <td className="text-start">{exchange.exchange_rank}</td>
        <td>
          <div className="flex items-center gap-2 break-all">
            <div className="rounded-full overflow-hidden grid place-content-center min-w-6 max-w-6 min-h-6 max-h-6">
              <img
                src={exchange.logo}
                loading="lazy"
                width={"24px"}
                height={"24px"}
                alt={`${exchange.name} logo`}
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
          return (
            <TD key={`dynamic_exchange_td_${metric}`} exchange={exchange} />
          );
        })}
      </tr>
    );
  }
);

ExchangeTableRow.displayName = "ExchangeTableRow";

export default ExchangeTableRow;
