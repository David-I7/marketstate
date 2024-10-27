"use client";

import TrendingCoins from "./TrendingCoins";
import TrendingNfts from "./TrendingNfts";
import { useEffect, useRef } from "react";
import { RelevantTrendingData } from "@/lib/coinGecko";

const TrendingCarousel = ({ data }: { data: RelevantTrendingData }) => {
  const trendingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const intervalId = setInterval(() => {
      const PARENT_PADDING = -12;
      console.log(parseInt(trendingRef.current?.style.transform!));
      if (parseInt(trendingRef.current?.style.transform!) < 0) {
        trendingRef.current!.style.transform = `translateX(0px)`;
      }

      const trendingWidth = trendingRef.current?.offsetWidth!;

      trendingRef.current!.style.transform = `translateX(${
        -trendingWidth + PARENT_PADDING
      }px)`;
    }, 2000);

    return () => clearInterval(intervalId);
  });

  return (
    <div
      ref={trendingRef}
      className="flex gap-3 translate-x-0 transition-transform"
    >
      <TrendingCoins data={data} />
      <TrendingNfts data={data} />
    </div>
  );
};

export default TrendingCarousel;
