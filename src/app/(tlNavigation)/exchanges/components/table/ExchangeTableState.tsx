"use client";
import {
  PaginatedExchangeData,
  RelevantExhangeData,
} from "@/lib/coinMarketCap";
import React, { useContext, useState } from "react";
import ExchangesFilterChipBar from "./ExchangesFilterChipBar";
import ExchangeTableMemoWrapper from "./ExchangeTableMemoWrapper";
import dynamic from "next/dynamic";
import ContextSkeleton from "@/components/skeleton/ContextSkeleton";
import { WindowContext } from "@/context/WindowContext";
import TablePaginationClient from "@/components/pagination/TablePaginationClient";

const ExchangeContextProvider = dynamic(
  () =>
    import("../../context/ExchangeTableContext").then(
      (mod) => mod.ExchangeContextProvider
    ),
  {
    ssr: false,
    loading: () => (
      <ContextSkeleton favorites={false} chipAmount={1} perPage={100} />
    ),
  }
);

type ExchangeTableStateProps = {
  exchangeIds: number[];
  exchangeData: RelevantExhangeData;
};

const ExchangeTableState = ({
  exchangeData,
  exchangeIds,
}: ExchangeTableStateProps) => {
  const { size } = useContext(WindowContext);
  const [pageInfo, setPageInfo] = useState({
    page: 1,
    perPage: size === 640 ? 25 : size === 768 ? 50 : 100,
  });
  const { paginatedExchangeData, totalResults } = getPaginatedExchangeData(
    exchangeData,
    exchangeIds,
    pageInfo.page,
    pageInfo.perPage
  );

  const handleConfirmedSelection = (perPage: number) => {
    setPageInfo({ page: 1, perPage });
  };
  const handlePageChange = (page: number) => {
    setPageInfo((prev) => ({ page, perPage: prev.perPage }));
  };
  return (
    <ExchangeContextProvider>
      <ExchangesFilterChipBar />
      <ExchangeTableMemoWrapper data={paginatedExchangeData} />
      <TablePaginationClient
        deviceTypeWidth={size}
        totalResults={totalResults}
        PAGE={pageInfo.page}
        PER_PAGE={pageInfo.perPage}
        handlePageChange={handlePageChange}
        handlePerPageChange={handleConfirmedSelection}
      />
    </ExchangeContextProvider>
  );
};

export default ExchangeTableState;

function getPaginatedExchangeData(
  exchangeData: RelevantExhangeData,
  exchangeIds: number[],
  page: number,
  perPage: number
): {
  paginatedExchangeData: PaginatedExchangeData[];
  totalResults: number;
} {
  const paginatedExchangeData: PaginatedExchangeData[] = [];
  const totalResults = Object.keys(exchangeData.data).length;
  const start = page * perPage - perPage;
  const end = page * perPage < totalResults ? page * perPage : totalResults;
  //assuming perPage and page are validated
  for (let i = start; i < end; i++) {
    const exchange = exchangeData.data[exchangeIds[i]];
    const mutatedExchange: PaginatedExchangeData = {
      ...exchange,
      exchange_rank: i + 1,
    };
    paginatedExchangeData.push(mutatedExchange);
  }

  return { paginatedExchangeData, totalResults };
}
