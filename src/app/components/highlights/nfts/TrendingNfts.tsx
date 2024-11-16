import { RelevantTrendingData } from "@/lib/coinGecko";
import TrendingListItem from "../TrendingListItem";
import Trending from "@/components/icons/Trending";
import DynamicViewMoreNfts from "./DynamicViewMoreNfts";
import React from "react";

type TrendingNftsProps = {
  data: RelevantTrendingData;
  isOpen: boolean;
  toggleDialog: () => void;
};

const TrendingNfts = React.memo(
  ({ data, toggleDialog, isOpen }: TrendingNftsProps) => {
    return (
      <div className="min-w-full">
        <div className="flex items-center justify-between">
          <div className="flex items-center text-on-surface-varient font-medium">
            <Trending />
            <p>Trending Nfts</p>
          </div>
          <DynamicViewMoreNfts
            toggleDialog={toggleDialog}
            isOpen={isOpen}
            data={data}
          />
        </div>
        <ol className="mt-2 min-w-full">
          {data.nfts.map((nft, index) => {
            if (index > 2) return;
            return (
              <TrendingListItem
                type="NFT"
                key={`trending_${nft.id}`}
                image={nft.thumb}
                name={nft.name}
                currentPrice={nft.floor_price_in_native_currency}
                price_change_perventage_24h={
                  nft.floor_price_24h_percentage_change
                }
                id={nft.id}
                currencySymbol={nft.native_currency_symbol.toUpperCase()}
              />
            );
          })}
        </ol>
      </div>
    );
  }
);

TrendingNfts.displayName = "TrendingNfts";

export default TrendingNfts;
