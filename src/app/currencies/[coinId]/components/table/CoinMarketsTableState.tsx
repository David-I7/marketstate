"use client";
import { RelevantCoinData } from "@/lib/coinGecko";
import React, { useState } from "react";
import MarketsTable from "./MarketsTable";
import TablePaginationClient from "./TablePaginationClient";
// import TablePagination from "@/components/pagination/TablePagination";

const CoinMarketsTableState = ({
  data,
  filteredMarkets,
}: {
  data: RelevantCoinData;
  filteredMarkets: RelevantCoinData["tickers"];
}) => {
  const [pageInfo, setPageInfo] = useState({ page: 1, perPage: 25 });
  const paginatedCoinMarkets = getPaginatedCoinMarkets(
    filteredMarkets,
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
    <>
      <MarketsTable coinData={data} data={paginatedCoinMarkets} />
      <TablePaginationClient
        totalResults={filteredMarkets.length}
        handlePageChange={handlePageChange}
        handlePerPageChange={handleConfirmedSelection}
        PAGE={pageInfo.page}
        PER_PAGE={pageInfo.perPage}
      />
    </>
  );
};

export default CoinMarketsTableState;

export type PaginatedCoinMarkets = (RelevantCoinData["tickers"][number] & {
  market_rank: number;
  name: string;
})[];

export function getPaginatedCoinMarkets(
  data: RelevantCoinData["tickers"],
  page: number,
  perPage: number
): PaginatedCoinMarkets {
  // Market rank is just the order I receive the data in

  const paginatedCoinMarketsData: PaginatedCoinMarkets = [];

  const start = perPage * page - perPage;
  const end = perPage * page < data.length ? perPage * page : data.length;

  for (let i = start; i < end; i++) {
    paginatedCoinMarketsData.push({
      ...data[i],
      market_rank: i + 1,
      name: data[i]["market"].name,
    });
  }

  return paginatedCoinMarketsData;
}
