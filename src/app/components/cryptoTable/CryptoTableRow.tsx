import { formatCurrency } from "@/utils/numbers";
import AddToWatchlist from "@/components/buttons/AddToWatchlist";
import { CoinIds, RelevantCoinListDataType } from "@/lib/coinGecko";
import { TableTDLookup } from "@/data/table/cryptoTable";
import React, { MouseEvent } from "react";
import { Favorites } from "./CryptoTable";

const CryptoTableRow = React.memo(
  ({
    coin,
    favorites,
    handleFavoritesChange,
    initialMetrics,
    inRangeLarge,
    handleNavClick,
    validCoinIds,
  }: {
    coin: RelevantCoinListDataType;
    favorites: Favorites;
    handleFavoritesChange: <T>(
      e: MouseEvent<T>,
      key: string,
      coinName: string
    ) => void;
    initialMetrics: string[];
    inRangeLarge: boolean;
    validCoinIds: CoinIds;
    handleNavClick: (coinID: string) => void;
  }) => {
    if (!coin.current_price) {
      return null as unknown as React.JSX.Element;
    }

    const invalidCoinID = validCoinIds[coin.id] ? false : true;

    return (
      <tr
        onClick={() => {
          if (!invalidCoinID) handleNavClick(coin.id);
        }}
        data-invalid-coinid={`${invalidCoinID}`}
      >
        <td className="">
          {!invalidCoinID && (
            <AddToWatchlist
              handleFavoritesChange={handleFavoritesChange}
              coin={coin}
              favorites={favorites}
            />
          )}
        </td>
        <td className="">{coin.market_cap_rank}</td>
        <td className="">
          <div className="flex gap-2 items-center">
            <div className="overflow-hidden flex items-center justify-between rounded-full min-w-6 max-w-6 min-h-6 max-h-6">
              <img
                loading="lazy"
                src={coin.image}
                className="object-cover"
                alt={`${coin.name} Logo`}
              />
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
  },
  (prevProps, newProps) => {
    if (
      prevProps.coin === newProps.coin &&
      prevProps.inRangeLarge === newProps.inRangeLarge &&
      prevProps.initialMetrics === newProps.initialMetrics
    )
      return true;
    return false;
  }
);

CryptoTableRow.displayName = "CryptoTableRow";

export default CryptoTableRow;
