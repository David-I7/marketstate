"use client";
import Percentage from "@/components/Percentage";
import {
  RelevantCoinListDataType,
  RelevantTrendingData,
} from "@/lib/coinGecko";
import { formatCurrency } from "@/utils/numbers";
import React, { useContext, useMemo } from "react";
import { MdTrendingUp } from "react-icons/md";
import Link from "next/link";
import { SearchContext } from "@/context/SearchContext";

type HomeSearchPopupProps = {
  trendingData: RelevantTrendingData;
  coinList: RelevantCoinListDataType[];
};

const HomeSearchPopup = ({ trendingData, coinList }: HomeSearchPopupProps) => {
  const { deferredSearchInput, popupId } = useContext(SearchContext);

  const handleNavigation = () => {
    const searchBar = document.getElementById("searchBarInput")!;
    searchBar!.blur();
  };

  const filteredCoinList = useMemo(() => {
    if (!deferredSearchInput) return [];
    return coinList.filter((coin) => {
      if (
        coin.name.toUpperCase().includes(deferredSearchInput.toUpperCase()) ||
        coin.symbol.toUpperCase().includes(deferredSearchInput.toUpperCase())
      )
        return true;
      return false;
    });
  }, [deferredSearchInput, coinList]);

  return (
    <>
      <div
        id={popupId}
        onMouseDown={(e) => e.preventDefault()}
        className="absolute -bottom-2 translate-y-full max-h-[500px] bg-surface-container-lowest shadow-level-2 z-30 rounded-xl p-3 overflow-y-auto w-full"
      >
        <section>
          {!deferredSearchInput && (
            <>
              {" "}
              <div className="pointer-events-none flex items-center gap-1 font-medium text-on-surface-heading-varient">
                <MdTrendingUp size={18} />
                Trending
              </div>
              <ul className="pt-3 ">
                {trendingData.coins.map((coin, index) => {
                  if (index < 9) {
                    return (
                      <li
                        key={`trending_coin_${coin.item.id}`}
                        className="font-body-s"
                      >
                        <Link
                          prefetch={false}
                          onClick={handleNavigation}
                          href={`/currencies/${coin.item.id}`}
                          className="bg-surface-container-lowest hover:bg-hover-varient flex items-center justify-between gap-2 h-12 cursor-pointer"
                        >
                          <div className="flex items-center gap-2 flex-1">
                            <div className="rounded-full overflow-hidden inline-grid place-content-center">
                              <img
                                loading="lazy"
                                src={coin.item.small}
                                alt="Logo"
                                width={"24px"}
                                height={"24px"}
                                className="object-cover h-6 w-6"
                              />
                            </div>
                            <div className="flex flex-col gap-1 flex-1">
                              <div className="font-medium leading-none line-clamp-1">
                                {coin.item.name}
                              </div>
                              <div className="text-on-surface-body-varient-lowest leading-none font-body-xs">
                                {coin.item.symbol}
                              </div>
                            </div>
                          </div>
                          <div className=" flex flex-col items-end">
                            <div className="leading-none">
                              {formatCurrency(coin.item.data.price)}
                            </div>
                            <div>
                              <Percentage
                                percentage={
                                  coin.item.data.price_change_percentage_24h.usd
                                }
                              />
                            </div>
                          </div>
                        </Link>
                      </li>
                    );
                  }
                  return;
                })}
              </ul>
            </>
          )}
          {deferredSearchInput && (
            <>
              <div className="font-body-xs text-on-surface-body-varient-lowest">
                {filteredCoinList.length === 1
                  ? `${1} result`
                  : `${filteredCoinList.length} results`}
              </div>
              <ul>
                {filteredCoinList.length ? (
                  filteredCoinList.map((coin) => {
                    return (
                      <li
                        key={`trending_coin_${coin.id}`}
                        className="font-body-s"
                      >
                        <Link
                          prefetch={false}
                          onClick={handleNavigation}
                          href={`/currencies/${coin.id}`}
                          className="bg-surface-container-lowest px-2 rounded hover:bg-hover-varient flex items-center justify-between gap-2 h-12 cursor-pointer"
                        >
                          <div className="flex items-center gap-2 flex-1">
                            <div className="rounded-full overflow-hidden inline-grid place-content-center">
                              <img
                                loading="lazy"
                                src={coin.image}
                                alt="Logo"
                                width={"24px"}
                                height={"24px"}
                                className="object-cover h-6 w-6"
                              />
                            </div>
                            <div className="flex flex-col gap-1 flex-1">
                              <div className="font-medium leading-none line-clamp-1">
                                {coin.name}
                              </div>
                              <div className="text-on-surface-body-varient-lowest leading-none font-body-xs">
                                {coin.symbol.toUpperCase()}
                              </div>
                            </div>
                          </div>
                          <div className=" flex flex-col items-end">
                            <div className="leading-none">
                              {formatCurrency(coin.current_price)}
                            </div>
                            <div>
                              <Percentage
                                percentage={coin.price_change_percentage_24h}
                              />
                            </div>
                          </div>
                        </Link>
                      </li>
                    );
                  })
                ) : (
                  <li className="font-body-s">
                    No search results for &quot;{deferredSearchInput}&quot;
                  </li>
                )}
              </ul>
            </>
          )}
        </section>
      </div>
    </>
  );
};

export default HomeSearchPopup;
