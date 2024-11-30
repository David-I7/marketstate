"use client";
import { RelevantCoinData } from "@/lib/coinGecko";
import dynamic from "next/dynamic";
import React from "react";

const WatchlistToggle = dynamic(() => import("./WatchlistToggle"), {
  ssr: false,
  loading: () => (
    <div className="w-8 h-8 flex-shrink-0 bg-surface-container-low rounded-full"></div>
  ),
});

const AddToWatchlist = ({ coin }: { coin: RelevantCoinData }) => {
  return <WatchlistToggle coinId={coin.id} coinName={coin.name} />;
};

export default AddToWatchlist;
