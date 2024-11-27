import { RelevantCoinData } from "@/lib/coinGecko";
import React from "react";
import CoinChart from "./CoinChart";

const CoinChartSection = ({ coin }: { coin: RelevantCoinData }) => {
  return (
    <section>
      <h2>{coin.name} to USD chart</h2>

      <CoinChart coin={coin} />
    </section>
  );
};

export default CoinChartSection;
