import {
  formatCompactNumber,
  formatCurrency,
  toNativeCurrencyCompact,
  toLocaleString,
} from "@/utils/numbers";
import AddToWatchlist from "@/components/AddToWatchlist";
import ProgressBar from "@/components/ProgressBar";
import Percentage from "@/components/Percentage";
import Sparkline from "@/components/Sparkline";
import { RelevantCoinListDataType } from "@/lib/coinGecko";
import { useWindowSizeSsrFalse } from "@/hooks/useWindowSize";

const CryptoTableRow = ({
  coin,
  favorites,
  handleFavoritesChange,
}: {
  coin: RelevantCoinListDataType;
  favorites: Record<string, string>;
  handleFavoritesChange: (key: string, value: string) => void;
}) => {
  const inRangeLarge = useWindowSizeSsrFalse(Number.POSITIVE_INFINITY, 1024);

  return (
    <tr className="">
      <td className="">
        <AddToWatchlist
          handleFavoritesChange={handleFavoritesChange}
          coinId={coin.id}
          favorites={favorites}
        />
      </td>
      <td className="">{coin.market_cap_rank}</td>
      <td className="">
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
      <td className="text-right ">{formatCurrency(coin.current_price)}</td>
      <td className="">
        <div className="flex justify-end items-center">
          <Percentage
            percentage={coin.price_change_percentage_1h_in_currency}
          />
        </div>
      </td>
      <td className="">
        <div className="flex justify-end items-center">
          <Percentage percentage={coin.price_change_percentage_24h} />
        </div>
      </td>
      <td className="">
        <div className="flex justify-end items-center">
          <Percentage
            percentage={coin.price_change_percentage_7d_in_currency}
          />
        </div>
      </td>
      <td className="text-right ">
        {inRangeLarge
          ? `$${toLocaleString(coin.market_cap, 0, 0)}`
          : `$${formatCompactNumber(coin.market_cap)}`}
      </td>
      <td className="">
        <div className="flex flex-col items-end gap-1">
          {inRangeLarge
            ? `$${toLocaleString(coin.total_volume, 0, 0)}`
            : `$${formatCompactNumber(coin.total_volume)}`}
          <span className="text-on-surface-body-varient-lowest font-body-xs text-nowrap">
            {toNativeCurrencyCompact(
              coin.total_volume,
              coin.current_price,
              coin.symbol.toLocaleUpperCase()
            )}
          </span>
        </div>
      </td>
      <td className="">
        <div className="text-right flex flex-col justify-center items-end gap-1">
          {inRangeLarge ? (
            <ProgressBar
              symbol={coin.symbol}
              circulatingSupply={coin.circulating_supply}
              maxSupply={coin.max_supply}
              compact={false}
            />
          ) : (
            <ProgressBar
              symbol={coin.symbol}
              circulatingSupply={coin.circulating_supply}
              maxSupply={coin.max_supply}
            />
          )}
        </div>
      </td>
      <td className="">
        <Sparkline
          large={inRangeLarge}
          sparklineData={coin.sparkline_in_7d.price}
        />
      </td>
    </tr>
  );
};

export default CryptoTableRow;
