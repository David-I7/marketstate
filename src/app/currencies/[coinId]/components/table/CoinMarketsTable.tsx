import { RelevantCoinData } from "@/lib/coinGecko";
import React from "react";
import CoinMarketsTableState from "./CoinMarketsTableState";

const CoinMarketsTable = ({ coin }: { coin: RelevantCoinData }) => {
  if (!coin["tickers"]?.length) return;
  const filteredMarkets = filterMarkets(coin["tickers"]);

  if (!filteredMarkets.length) return;

  return (
    <section className="mt-8 main-max">
      <h2 className="mb-4">{coin.name} Markets</h2>
      <CoinMarketsTableState data={coin} filteredMarkets={filteredMarkets} />
    </section>
  );
};

export default CoinMarketsTable;

function filterMarkets(
  tickers: RelevantCoinData["tickers"]
): RelevantCoinData["tickers"] {
  return tickers.filter((ticker) => {
    if (ticker.base.length > 10 || ticker.target.length > 10) return false;
    if (!ticker.bid_ask_spread_percentage) return false;
    if (ticker.converted_volume.usd < 1000) return false;
    return true;
  });
}
