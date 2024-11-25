"use client";
import React from "react";
import dynamic from "next/dynamic";
import ContextSkeleton from "@/components/skeleton/ContextSkeleton";
import { RelevantCoinListDataType } from "@/lib/coinGecko";

const WatchlistTableState = dynamic(() => import("./WatchlistTableState"), {
  ssr: false,
  loading: () => <ContextSkeleton perPage={25} chipAmount={1} />,
});

const WatchlistDynamicImport = ({
  data,
}: {
  data: RelevantCoinListDataType[];
}) => {
  return <WatchlistTableState data={data} />;
};

export default WatchlistDynamicImport;
