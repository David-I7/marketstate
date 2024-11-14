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
  isOpen: boolean;
};

const ViewMoreNfts = ({
  data,
  id,
  isOpen,
  toggleDialog,
}: ViewMoreNftsProps) => {
  return (
    <ViewMore isOpen={isOpen} id={id} toggleDialog={toggleDialog}>
      <BottomSheet
        id={id}
        height="75vh"
        heading={
          <div className="flex items-center text-on-surface-varient font-medium">
            <Trending />
            <p>Top Trending Nfts</p>
          </div>
        }
        onClickClose={toggleDialog}
      >
        <section className="font-body-s flex-1 p-3 overflow-y-auto">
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
                  <div className="flex items-center gap-2">
                    <div className="min-h-6 max-h-6 min-w-6 max-w-6 rounded-lg overflow-hidden flex items-center justify-center">
                      <img
                        loading="lazy"
                        src={NFT.thumb}
                        width={"24px"}
                        height={"24px"}
                        alt="Logo"
                      />
                    </div>
                    {NFT.name}
                  </div>
                  <div className="flex items-center gap-2">
                    {formatCurrency(
                      NFT.floor_price_in_native_currency,
                      NFT.symbol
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
            This list is sorted by Nfts that are most searched for in the last
            day
          </p>
        </section>
      </BottomSheet>
    </ViewMore>
  );
};

export default ViewMoreNfts;
