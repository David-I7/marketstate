"use client";

import CandlestickChart from "@/components/charts/CandlestickChart";
import LineChart from "@/components/charts/LineChart";
import MediumSizeWrapper from "@/components/MediumSizeWrapper";
import { RelevantCoinData } from "@/lib/coinGecko";

const CoinChart = ({ coin }: { coin: RelevantCoinData }) => {
  return (
    <>
      <MediumSizeWrapper>
        <LineChart coin={coin} />
      </MediumSizeWrapper>
      <CandlestickChart coin={coin} />
    </>
  );
};

export default CoinChart;
