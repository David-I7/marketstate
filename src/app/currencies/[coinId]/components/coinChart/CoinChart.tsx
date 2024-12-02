"use client";

import { RelevantCoinData } from "@/lib/coinGecko";
import dynamic from "next/dynamic";
import type { State } from "./CoinChartState";
import ChartSkeleton from "@/components/skeleton/ChartSkeleton";
const LineChart = dynamic(() => import("@/components/charts/LineChart"), {
  ssr: false,
  loading: () => <ChartSkeleton />,
});
const CandlestickChart = dynamic(
  () => import("@/components/charts/CandlestickChart"),
  {
    ssr: false,
    loading: () => <ChartSkeleton />,
  }
);

const CoinChart = ({
  coin,
  state,
}: {
  state: State;
  coin: RelevantCoinData;
}) => {
  return (
    <>
      {state.chartType === "line" && (
        <LineChart
          coin={coin}
          dataType={state.dataType}
          timeframe={state.timeframe}
        />
      )}
      {state.chartType === "candlestick" && (
        <CandlestickChart
          dataType={state.dataType}
          timeframe={state.timeframe}
          coin={coin}
        />
      )}
    </>
  );
};

export default CoinChart;
