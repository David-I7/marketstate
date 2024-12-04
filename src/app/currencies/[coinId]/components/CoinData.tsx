import { getCoinDataFacade } from "@/lib/coinGecko";
import React from "react";
import { notFound } from "next/navigation";
import CoinIdentifier from "./CoinIdentifier";
import CoinChartSection from "./coinChart/CoinChartSection";
import CoinPriceConverter from "./CoinPriceConverter";
import CoinStatistics from "./CoinStatistics";
import CoinInfo from "./CoinInfo";
import CoinMarketsTable from "./table/CoinMarketsTable";
import AboutCoin from "./AboutCoin";

const CoinData = async ({ coinId }: { coinId: string }) => {
  const { data, error } = await getCoinDataFacade(coinId);

  if (error) {
    if (error.message === "Not Found") notFound();
    else {
      throw error;
    }
  }

  return (
    <>
      <h1 className="off-screen">{data!.name} page</h1>
      <section className="main-max coin-page-grid w-full">
        <div className="lg:hidden">
          <CoinIdentifier coin={data!} />
        </div>
        <div className="coin-page-grid-item-1 lg:pr-4 w-full lg:pb-4">
          <CoinChartSection coin={data!} />
        </div>
        <div className="coin-page-grid-item-2 lg:pr-4">
          <AboutCoin coin={data!} />
        </div>

        <div className="lg:pl-4 lg:pb-4 lg:flex lg:flex-col lg:border-l border-l-outline-varient-lowest coin-page-grid-item-3">
          <div className="hidden lg:block">
            <CoinIdentifier coin={data!} />
          </div>
          <CoinPriceConverter coin={data!} />
          <CoinStatistics coin={data!} />
          <CoinInfo coin={data!} />
        </div>
      </section>
      <CoinMarketsTable coin={data!} />
    </>
  );
};

export default CoinData;
