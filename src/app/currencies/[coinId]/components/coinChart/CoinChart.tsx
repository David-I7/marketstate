"use client";

import CandlestickChart from "@/components/charts/CandlestickChart";
import { RelevantCoinData } from "@/lib/coinGecko";
import dynamic from "next/dynamic";

const LineChart = dynamic(() => import("@/components/charts/LineChart"), {
  ssr: false,
});
const CandleStickChart = dynamic(
  () => import("@/components/charts/LineChart"),
  {
    ssr: false,
  }
);

const CoinChart = ({ coin }: { coin: RelevantCoinData }) => {
  return (
    <>
      <LineChart coin={coin} dataType="marketcap" timeframe="7d" />

      {/* <CandlestickChart dataType="marketcap" coin={coin} /> */}
    </>
  );
};

export default CoinChart;
