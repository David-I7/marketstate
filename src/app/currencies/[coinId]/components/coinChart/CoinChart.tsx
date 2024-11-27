"use client";

import LineChart from "@/components/LineChart";
import { RelevantCoinData } from "@/lib/coinGecko";

const CoinChart = ({ coin }: { coin: RelevantCoinData }) => {
  return <LineChart sparklineData={coin.market_data.sparkline_7d.price} />;
};

export default CoinChart;
