"use client";

import ViewMore from "@/components/buttons/ViewMore";
import BottomSheet from "@/components/pagination/BottomSheet";
import Trending from "@/components/icons/Trending";
import { RelevantTrendingData } from "@/lib/coinGecko";
import { formatCurrency } from "@/utils/numbers";
import Percentage from "@/components/Percentage";

type ViewMoreNftsProps = {
  data: RelevantTrendingData;
  toggleDialog: () => void;
  id: string;
};

const ViewMoreNfts = ({ data, id, toggleDialog }: ViewMoreNftsProps) => {
  return (
    <BottomSheet
      id={id}
      height="75vh"
      heading={
        <div className="flex items-center text-on-surface-varient font-medium">
          <Trending />
          <p>Top 7 Trending Nfts</p>
        </div>
      }
      onClickClose={toggleDialog}
    >
      <section className="font-body-s flex-1 p-3 [@media_(min-width:500px)]:px-6 overflow-y-auto">
        <div className="flex font-medium justify-between">
          NFT{" "}
          <div className="flex gap-2">
            Price <div className="w-[66px]  flex justify-end">24h%</div>
          </div>
        </div>
        <ol>
          {data.nfts.map((NFT) => {
            return (
              <li
                key={`view_more_${NFT.id}`}
                className="flex items-center justify-between gap-2 border-b border-outline-varient py-2 last:border-b-0  min-h-14"
              >
                <div className="flex items-center gap-2 break-all">
                  <div className="min-h-8 max-h-8 min-w-8 max-w-8 rounded-lg overflow-hidden flex items-center justify-center">
                    <img
                      loading="lazy"
                      src={NFT.thumb}
                      width={"24px"}
                      height={"24px"}
                      alt="Logo"
                    />
                  </div>
                  <div className="flex flex-col md:flex-row md:gap-2 leading-5 font-medium">
                    {NFT.name}
                    <div className="font-body-xs font-normal text-on-surface-body-varient-lowest">
                      {NFT.symbol}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {formatCurrency(
                    NFT.floor_price_in_native_currency,
                    NFT.native_currency_symbol.toUpperCase()
                  )}

                  <div className="w-[66px] flex justify-end">
                    {NFT.floor_price_24h_percentage_change >= 100 ? (
                      <Percentage
                        percentage={NFT.floor_price_24h_percentage_change}
                        MIN_MAX_PRECISION={0}
                      />
                    ) : (
                      <Percentage
                        percentage={NFT.floor_price_24h_percentage_change}
                      />
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
        <p className="font-body-s text-on-surface-body-varient-low mt-4 mb-1">
          This list is sorted by Nfts that are most searched for in the last day
        </p>
      </section>
    </BottomSheet>
  );
};

export default ViewMoreNfts;
