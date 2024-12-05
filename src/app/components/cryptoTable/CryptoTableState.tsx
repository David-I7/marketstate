"use client";

import { useContext, useEffect, useState, useTransition } from "react";
import { HomeContext } from "@/context/HomeContext";
import { WindowContext } from "@/context/WindowContext";
import TableSkeleton from "@/components/skeleton/TableSkeleton";
import FilterChipBar from "./CryptoFilterChipBar";
import CryptoTableMemoWrapper from "./CryptoTableMemoWrapper";
import dynamic from "next/dynamic";
import ContextSkeleton from "@/components/skeleton/ContextSkeleton";
import TablePaginationClient from "@/components/pagination/TablePaginationClient";
import { RelevantCoinListDataType } from "@/lib/coinGecko";

const CryptoTableProvider = dynamic(
  () => import("../../context/CryptoTableContext"),
  { ssr: false, loading: () => <ContextSkeleton perPage={100} /> }
);

const CryptoTableState = () => {
  const { deviceTypeWidth, deviceType, category, coinList } = useTableState();
  const [isPending, startTransition] = useTransition();
  const [pageInfo, setPageInfo] = useState({
    page: 1,
    perPage: deviceTypeWidth === 640 ? 25 : deviceTypeWidth === 768 ? 50 : 100,
  });
  const { paginatedCoinList, totalResults } = getPaginatedCoinsList(
    coinList,
    pageInfo.page,
    pageInfo.perPage
  );

  const handleConfirmedSelection = (perPage: number) => {
    setPageInfo({ page: 1, perPage });
  };
  const handlePageChange = (page: number) => {
    setPageInfo((prev) => ({ page, perPage: prev.perPage }));
  };

  // useEffect(() => {
  //   if (page === 1) {
  //     return;
  //   }

  //   const updatedSearchParams = new URLSearchParams({
  //     page: page.toString(),
  //     per_page: perPage.toString(),
  //   });

  //   window.history.replaceState(null, "", `?${updatedSearchParams.toString()}`);
  // }, []);

  return (
    <CryptoTableProvider>
      <FilterChipBar
        deviceType={deviceType}
        perPage={pageInfo.perPage}
        category={category}
        startTransition={startTransition}
      />
      {isPending ? (
        <TableSkeleton perPage={pageInfo.perPage} />
      ) : (
        <CryptoTableMemoWrapper data={paginatedCoinList} />
      )}

      <TablePaginationClient
        deviceTypeWidth={deviceTypeWidth}
        totalResults={totalResults}
        PAGE={pageInfo.page}
        PER_PAGE={pageInfo.perPage}
        handlePageChange={handlePageChange}
        handlePerPageChange={handleConfirmedSelection}
      />

      {/* <TablePagination
        PAGE={page}
        PER_PAGE={perPage}
        deviceTypeWidth={deviceTypeWidth}
        totalResults={totalResults}
        category={category}
      /> */}
    </CryptoTableProvider>
  );
};

export default CryptoTableState;

function useTableState() {
  const { category, coinList } = useContext(HomeContext);
  const { deviceType, size } = useContext(WindowContext);

  return {
    deviceTypeWidth: size,
    category,
    coinList,
    deviceType,
  };
}

function getPaginatedCoinsList(
  coinList: RelevantCoinListDataType[],
  page: number,
  perPage: number
): { totalResults: number; paginatedCoinList: RelevantCoinListDataType[] } {
  const totalResults = coinList.length;

  const paginatedCoins: RelevantCoinListDataType[] = [];
  const start = page * perPage - perPage;
  const end = page * perPage < totalResults ? page * perPage : totalResults;

  for (let i = start; i < end; i++) {
    paginatedCoins.push(coinList[i]);
  }

  return { totalResults, paginatedCoinList: paginatedCoins };
}
