import AddToWatchlist from "./watchlist/AddToWatchlist";
import Percentage from "@/components/Percentage";
import RankBadge from "@/components/RankBadge";
import { RelevantCoinData } from "@/lib/coinGecko";
import { formatCurrency } from "@/utils/numbers";
import React from "react";

const CoinIdentifier = ({ coin }: { coin: RelevantCoinData }) => {
  return (
    <section className="flex flex-col gap-2 mb-8 lg:mb-0">
      <div className="flex justify-between items-center gap-2">
        <div className="grid grid-cols-[36px_auto_auto_auto] place-items-center">
          <img
            src={coin.image.small}
            alt={`${coin.name} logo`}
            className="rounded-full object-cover max-h-[36px] max-w-[36px]"
          />
          <div className="font-medium font-body-l pl-2 pr-1 w-full break-all line-clamp-2  text-ellipsis ">
            {coin.name}
          </div>
          <div className="text-on-surface-body-varient-lowest  font-body-s pl-1 pr-2">
            {coin.symbol.toUpperCase()}
          </div>

          <RankBadge style={{ fontSize: "12px" }} rank={coin.market_cap_rank} />
        </div>
        <AddToWatchlist coin={coin} />
      </div>
      <div className="flex items-center gap-2">
        <div className="text-2xl font-medium">
          {formatCurrency(coin.market_data.current_price.usd)}
        </div>
        <Percentage percentage={coin.market_data.price_change_percentage_24h} />
      </div>
    </section>
  );
};

export default CoinIdentifier;
