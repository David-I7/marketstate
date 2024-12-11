import { RelevantCoinData } from "@/lib/coinGecko";
import React from "react";
import CoinChartState from "./CoinChartState";

const CoinChartSection = ({ coin }: { coin: RelevantCoinData }) => {
  return (
    <section className="max-w-full w-full coin-chart-container">
      <h2 className="mb-4 ">{coin.symbol.toUpperCase()} to USD chart</h2>
      <CoinChartState coin={coin} />
    </section>
  );
};

export default CoinChartSection;
