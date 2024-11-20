import { DynamicTDProps } from "@/data/table/exchangeTable";

const ExchangeTableSupportedFiats = ({ exchange }: DynamicTDProps) => {
  return (
    <td>
      <div className="flex items-center justify-start">
        {exchange.fiats?.length > 3 && (
          <div className="flex flex-col">
            <div className="w-max">
              {exchange.fiats[0]}, {exchange.fiats[1]}, {exchange.fiats[2]}
            </div>
            <div className="font-body-xs text-on-surface-body-varient-lowest mt-1">
              + {exchange.fiats.length - 3} more
            </div>
          </div>
        )}
        {exchange.fiats?.length < 3 && exchange.fiats?.length > 0 && (
          <>
            <div>{exchange.fiats.join()}</div>
          </>
        )}
        {!exchange.fiats?.length && <div className="text-start w-full">--</div>}
      </div>
    </td>
  );
};

export default ExchangeTableSupportedFiats;
