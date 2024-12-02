import { getCoinDataFacade } from "@/lib/coinGecko";
import React from "react";
import { notFound } from "next/navigation";
import CoinIdentifier from "./CoinIdentifier";
import CoinChartSection from "./coinChart/CoinChartSection";
import CoinPriceConverter from "./CoinPriceConverter";
import CoinStatistics from "./CoinStatistics";
import CoinInfo from "./CoinInfo";
import CoinMarketsTable from "./CoinMarketsTable";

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
      <section className="main-max">
        <CoinIdentifier coin={data!} />
        <CoinChartSection coin={data!} />
        <CoinPriceConverter coin={data!} />
        <CoinStatistics coin={data!} />
        <CoinInfo coin={data!} />
        <CoinMarketsTable coin={data!} />
      </section>
    </>
  );
};

export default CoinData;
