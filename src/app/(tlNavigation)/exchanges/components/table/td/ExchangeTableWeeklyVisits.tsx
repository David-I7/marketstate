import { DynamicTDProps } from "@/data/table/exchangeTable";
import { formatCompactNumber, toLocaleString } from "@/utils/numbers";
const ExchangeTableWeeklyVisits = ({ exchange }: DynamicTDProps) => {
  return (
    <td className="text-end">
      <div className="lg:hidden block">
        {exchange.weekly_visits > 0
          ? formatCompactNumber(exchange.weekly_visits)
          : "--"}
      </div>
      <div className="lg:block hidden">
        {exchange.weekly_visits > 0
          ? `${toLocaleString(exchange.weekly_visits, 0, 0)}`
          : "--"}
      </div>
    </td>
  );
};

export default ExchangeTableWeeklyVisits;
