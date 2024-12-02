import { RelevantCoinData } from "@/lib/coinGecko";
import React from "react";
import PriceConverter from "./PriceConverter";

const CoinPriceConverter = ({ coin }: { coin: RelevantCoinData }) => {
  return (
    <section className="mt-8">
      <h2 className="mb-4">{coin.name} Price Converter</h2>
      <PriceConverter coin={coin} />
    </section>
  );
};

export default CoinPriceConverter;
