import Trending from "@/components/icons/Trending";
import IconTarget from "@/components/IconTarget";
import Percentage from "@/components/Percentage";
import { RelevantTrendingData } from "@/lib/coinGecko";
import { formatCurrency } from "@/utils/numbers";
import Link from "next/link";
import React from "react";
import { MdClose } from "react-icons/md";

type ViewMoreDialogCoinsContentProps = {
  data: RelevantTrendingData;
  toggleDialog: () => void;
};

const ViewMoreCoinsDialogContent = ({
  toggleDialog,
  data,
}: ViewMoreDialogCoinsContentProps) => {
  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) toggleDialog();
      }}
      className="p-6 h-full overflow-hidden rounded-[32px]"
    >
      <div className="flex flex-col overflow-hidden bg-surface-container-lowest  h-full rounded-[32px]">
        <div className="relative flex items-center justify-center text-on-surface-heading-varient font-body-l font-medium h-12 border-b border-b-outline-varient">
          <Trending />
          <p>Top 10 Trending Coins</p>
          <div className="absolute right-3">
            <IconTarget
              handleClick={toggleDialog}
              hover=""
              color=""
              icon={<MdClose size={24} />}
            />
          </div>
        </div>
        <section className="font-body-s flex-1 px-6 py-3 overflow-y-auto">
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
                    className="flex items-center justify-between gap-2  min-h-14"
                  >
                    <div className="flex items-center gap-2 font-medium">
                      <div className="min-h-6 max-h-6 min-w-6 max-w-6 rounded-full overflow-hidden flex items-center justify-center">
                        <img
                          loading="lazy"
                          src={coin.item.small}
                          width={"24px"}
                          height={"24px"}
                          alt="Logo"
                        />
                      </div>
                      {coin.item.name}
                    </div>
                    <div className="flex items-center gap-2">
                      {formatCurrency(coin.item.data.price)}
                      <div className="max-w-[66px] w-[66px] flex justify-end overflow-hidden">
                        {coin.item.data.price_change_percentage_24h.usd >=
                        100 ? (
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
      </div>
    </div>
  );
};

export default ViewMoreCoinsDialogContent;
