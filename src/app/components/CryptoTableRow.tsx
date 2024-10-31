import {
  formatCompactNumber,
  formatCurrency,
  toNativeCurrencyCompact,
} from "@/utils/numbers";
import { MdStarOutline } from "react-icons/md";
import ProgressBar from "@/components/ProgressBar";
import Percentage from "@/components/Percentage";
import Sparkline from "@/components/Sparkline";
import { RelevantCoinListDataType } from "@/lib/coinGecko";
import { useEffect } from "react";

const CryptoTableRow = ({ coin }: { coin: RelevantCoinListDataType }) => {
  return (
    <tr>
      <td className="">
        <MdStarOutline size={18} />
      </td>
      <td>{coin.market_cap_rank}</td>
      <td>
        <div className="flex gap-2 items-center">
          <div className="overflow-hidden flex items-center justify-between rounded-full min-w-6 max-w-6 min-h-6 max-h-6">
            <img src={coin.image} className="object-cover" />
          </div>
          <div className="flex-1 break-words overflow-hidden lg:flex lg:items-center lg:gap-2">
            <div className="font-medium">{coin.name}</div>

            <span className="text-on-surface-body-varient-lowest font-body-xs">
              {coin.symbol.toUpperCase()}
            </span>
          </div>
        </div>
        <div className="shadow-right hidden"></div>
      </td>
      <td className="text-right">{formatCurrency(coin.current_price)}</td>
      <td>
        <Percentage percentage={coin.price_change_percentage_1h_in_currency} />
      </td>
      <td>
        <Percentage percentage={coin.price_change_percentage_24h} />
      </td>
      <td>
        <Percentage percentage={coin.price_change_percentage_7d_in_currency} />
      </td>
      <td className="text-right">{formatCompactNumber(coin.market_cap)}</td>
      <td>
        <div className="flex flex-col items-end">
          ${formatCompactNumber(coin.total_volume)}
          <span className="text-on-surface-body-varient-lowest font-body-xs text-nowrap">
            {toNativeCurrencyCompact(
              coin.total_volume,
              coin.current_price,
              coin.symbol.toLocaleUpperCase()
            )}
          </span>
        </div>
      </td>
      <td className="text-right">
        <ProgressBar
          symbol={coin.symbol}
          circulatingSupply={coin.circulating_supply}
          maxSupply={coin.max_supply}
        />
      </td>
      <td>
        <Sparkline sparklineData={coin.sparkline_in_7d.price} />
      </td>
    </tr>
  );
};

export default CryptoTableRow;
