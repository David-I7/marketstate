import Trending from "@/components/icons/Trending";
import { RelevantTrendingData } from "@/lib/coinGecko";
import TrendingListItem from "../TrendingListItem";
import React from "react";
import DynamicViewMoreCoins from "./DynamicViewMoreCoins";

type TrendingCoinsProps = {
  data: RelevantTrendingData;
  isOpen: boolean;
  toggleDialog: () => void;
};

const TrendingCoins = React.memo(
  ({ data, isOpen, toggleDialog }: TrendingCoinsProps) => {
    return (
      <div className="min-w-full">
        <div className="flex items-center justify-between">
          <div className="flex items-center text-on-surface-varient font-medium">
            <Trending />
            <p>Trending Coins</p>
          </div>

          <DynamicViewMoreCoins
            data={data}
            isOpen={isOpen}
            toggleDialog={toggleDialog}
          />
        </div>
        <ol className="mt-2 min-w-full">
          {data.coins.map((coin, index) => {
            if (index > 2) return;
            return (
              <TrendingListItem
                key={`trending_${coin.item.id}`}
                image={coin.item.small}
                name={coin.item.name}
                currentPrice={coin.item.data.price}
                price_change_perventage_24h={
                  coin.item.data.price_change_percentage_24h.usd
                }
                id={coin.item.id}
              />
            );
          })}
        </ol>
      </div>
    );
  }
);

TrendingCoins.displayName = "TrendingCoins";

export default TrendingCoins;
