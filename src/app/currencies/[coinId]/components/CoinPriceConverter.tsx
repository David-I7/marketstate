import { RelevantCoinData } from "@/lib/coinGecko";
import React from "react";
import PriceConverter from "./PriceConverter/PriceConverter";

const CoinPriceConverter = ({ coin }: { coin: RelevantCoinData }) => {
  return (
    <section className="mt-8 lg:order-2">
      <h2 className="mb-4 lg:text-xl">{coin.name} Price Converter</h2>
      <PriceConverter coin={coin} />
    </section>
  );
};

export default CoinPriceConverter;
