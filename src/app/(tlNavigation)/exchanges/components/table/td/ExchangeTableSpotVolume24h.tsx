import { DynamicTDProps } from "@/data/table/exchangeTable";
import { formatCompactNumber, toLocaleString } from "@/utils/numbers";

const ExchangeTableSpotVolume24h = ({ exchange }: DynamicTDProps) => {
  return (
    <td className="text-end">
      <div className="lg:hidden block">
        {exchange.spot_volume_usd > 0
          ? formatCompactNumber(exchange.spot_volume_usd)
          : "--"}
      </div>
      <div className="lg:block hidden">
        {exchange.spot_volume_usd > 0
          ? `$${toLocaleString(exchange.spot_volume_usd, 0, 0)}`
          : "--"}
      </div>
    </td>
  );
};

export default ExchangeTableSpotVolume24h;
