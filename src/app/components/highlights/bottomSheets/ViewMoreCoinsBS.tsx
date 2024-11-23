"use client";

import BottomSheet from "@/components/pagination/BottomSheet";
import Trending from "@/components/icons/Trending";
import { RelevantTrendingData } from "@/lib/coinGecko";
import { formatCurrency } from "@/utils/numbers";
import Percentage from "@/components/Percentage";
import Link from "next/link";

type ViewMoreCoinsProps = {
  data: RelevantTrendingData;
  toggleDialog: () => void;
  id: string;
};

const ViewMoreCoins = ({ data, id, toggleDialog }: ViewMoreCoinsProps) => {
  return (
    <BottomSheet
      id={id}
      height="75vh"
      heading={
        <div className="flex items-center text-on-surface-varient font-medium">
          <Trending />
          <p>Top 10 Trending Coins</p>
        </div>
      }
      onClickClose={toggleDialog}
    >
      <section className="font-body-s flex-1 p-3 [@media_(min-width:500px)]:px-6 overflow-y-auto">
        <div className="flex font-medium justify-between">
          Coin{" "}
          <div className="flex gap-2">
            Price <div className="w-[66px]  flex justify-end">24h%</div>
          </div>
        </div>
        <ol>
          {data.coins.map((coin, index) => {
            if (index >= 10) return;
            return (
              <li
                className="border-b border-outline-varient last:border-b-0 hover:bg-hover-varient cursor-pointer"
                key={`view_more_${coin.item.id}`}
              >
                <Link
                  prefetch={false}
                  href={`/currencies/${coin.item.id}`}
                  className="flex items-center justify-between gap-2  min-h-14 py-2"
                >
                  <div className="flex items-center gap-2 break-all">
                    <div className="min-h-6 max-h-6 min-w-6 max-w-6 rounded-full overflow-hidden flex items-center justify-center">
                      <img
                        loading="lazy"
                        src={coin.item.small}
                        width={"24px"}
                        height={"24px"}
                        alt="Logo"
                      />
                    </div>
                    <div className="flex flex-col md:flex-row md:gap-2 leading-5 font-medium">
                      {coin.item.name}
                      <div className="font-body-xs font-normal text-on-surface-body-varient-lowest">
                        {coin.item.symbol}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {formatCurrency(coin.item.data.price)}
                    <div className="max-w-[66px] flex justify-end overflow-hidden">
                      {coin.item.data.price_change_percentage_24h.usd >= 100 ? (
                        <Percentage
                          percentage={
                            coin.item.data.price_change_percentage_24h.usd
                          }
                          MIN_MAX_PRECISION={0}
                        />
                      ) : (
                        <Percentage
                          percentage={
                            coin.item.data.price_change_percentage_24h.usd
                          }
                        />
                      )}
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
        <p className="font-body-s text-on-surface-body-varient-low mt-4 mb-1">
          This list is sorted by Coins that are most searched for in the last
          day
        </p>
      </section>
    </BottomSheet>
  );
};

export default ViewMoreCoins;
