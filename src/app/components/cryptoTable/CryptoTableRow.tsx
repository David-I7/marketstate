import { formatCurrency } from "@/utils/numbers";
import AddToWatchlist from "@/components/buttons/AddToWatchlist";
import { RelevantCoinListDataType } from "@/lib/coinGecko";
import { TableTDLookup } from "@/data/table";
import { MouseEvent } from "react";

const CryptoTableRow = ({
  coin,
  favorites,
  handleFavoritesChange,
  initialMetrics,
  inRangeLarge,
  handleNavClick,
}: {
  coin: RelevantCoinListDataType;
  favorites: Record<string, string>;
  handleFavoritesChange: <T>(
    e: MouseEvent<T>,
    key: string,
    value: string
  ) => void;
  initialMetrics: string[];
  inRangeLarge: boolean;
  handleNavClick: (coinID: string) => void;
}) => {
  return (
    <tr onClick={() => handleNavClick(coin.id)} className="">
      <td className="">
        <AddToWatchlist
          handleFavoritesChange={handleFavoritesChange}
          coinId={coin.id}
          coinName={coin.name}
          favorites={favorites}
        />
      </td>
      <td className="">{coin.market_cap_rank}</td>
      <td className="">
        <div className="flex gap-2 items-center">
          <div className="overflow-hidden flex items-center justify-between rounded-full min-w-6 max-w-6 min-h-6 max-h-6">
            <img src={coin.image} className="object-cover" alt="Logo" />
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
      {initialMetrics.map((metric) => {
        const TD = TableTDLookup.get(metric)!;
        return (
          <TD
            key={`dynamic_td_${metric}_${coin.id}`}
            coin={coin}
            inRangeLarge={inRangeLarge}
          />
        );
      })}
    </tr>
  );
};

export default CryptoTableRow;
