import Percentage from "@/components/Percentage";
import { CACHE_KEYS } from "@/data/api";
import { getTrendingData } from "@/lib/coinGecko";
import getOrSetCache from "@/services/redisDataAccess";
import { formatCurrency } from "@/utils/numbers";
import React from "react";

const TrendingNfts = async () => {
  const trendingData = getOrSetCache(CACHE_KEYS.trending, getTrendingData);
  const { data: awaitedTrendingData, error } = await trendingData;
  if (error) throw error;
  const data = awaitedTrendingData!;

  return (
    <section className="font-body-s flex-1 overflow-y-auto">
      <div className="flex font-medium justify-between">
        NFT{" "}
        <div className="flex gap-4">
          Price <div className="w-[66px]  flex justify-end">24h%</div>
          <div className="w-[130px] text-end hidden md:block">Last 7 days</div>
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
                <div
                  className={`${
                    NFT.thumb ? "" : "bg-surface-container-low"
                  } min-h-10 max-h-10 min-w-10 max-w-10 rounded-lg overflow-hidden flex items-center justify-center`}
                >
                  <img
                    loading="lazy"
                    src={NFT.thumb}
                    width={"40px"}
                    height={"40px"}
                    alt="Logo"
                  />
                </div>
                <div className="flex flex-col md:flex-row md:gap-2 leading-5 font-medium md:items-center items-start">
                  {NFT.name}
                  <div className="font-body-xs font-normal text-on-surface-body-varient-lowest">
                    {NFT.symbol}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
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

                <div className="hidden md:block">
                  <img
                    loading="lazy"
                    alt=""
                    src={NFT.data.sparkline}
                    className="h-8 w-[130px]"
                  />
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
  );
};

export default TrendingNfts;
