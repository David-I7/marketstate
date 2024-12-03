import { RelevantCoinData } from "@/lib/coinGecko";
import React from "react";
import CoinMarketsTableState from "./CoinMarketsTableState";

const CoinMarketsTable = ({ coin }: { coin: RelevantCoinData }) => {
  if (!coin["tickers"]?.length) return;

  return (
    <section className="mt-8 max-w-full w-full">
      <h2 className="mb-4">{coin.name} Markets</h2>
      <CoinMarketsTableState data={coin} />
    </section>
  );
};

export default CoinMarketsTable;
