import Trending from "@/components/icons/Trending";
import { RelevantTrendingData } from "@/lib/coinGecko";
import TrendingListItem from "./TrendingListItem";
import ViewMoreCoins from "../bottomSheets/ViewMoreCoins";
import SmallSizeWrapper from "@/components/SmallSizeWrapper";
import MediumSizeWrapper from "@/components/MediumSizeWrapper";
import Dialog from "@/app/components/highlights/ViewMoreCoinsDialog";

const TrendingCoins = ({ data }: { data: RelevantTrendingData }) => {
  return (
    <div className="min-w-full">
      <div className="flex items-center justify-between">
        <div className="flex items-center text-on-surface-varient font-medium">
          <Trending />
          <p>Trending Coins</p>
        </div>
        <MediumSizeWrapper>
          <Dialog data={data} />
        </MediumSizeWrapper>
        <SmallSizeWrapper>
          <ViewMoreCoins data={data} />
        </SmallSizeWrapper>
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
};

export default TrendingCoins;
