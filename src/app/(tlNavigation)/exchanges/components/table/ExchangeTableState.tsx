"use client";
import { PaginatedExchangeData } from "@/lib/coinMarketCap";
import React from "react";
import ExchangesFilterChipBar from "./ExchangesFilterChipBar";
import TablePagination from "@/components/pagination/TablePagination";
import ExchangeTableMemoWrapper from "./ExchangeTableMemoWrapper";
import dynamic from "next/dynamic";
import ContextSkeleton from "@/components/skeleton/ContextSkeleton";

const ExchangeContextProvider = dynamic(
  () =>
    import("../../context/ExchangeTableContext").then(
      (mod) => mod.ExchangeContextProvider
    ),
  { ssr: false, loading: () => <ContextSkeleton perPage={100} /> }
);

type ExchangeTableStateProps = {
  data: PaginatedExchangeData[];
  perPage: number;
  page: number;
  totalResults: number;
};

const ExchangeTableState = ({
  data,
  totalResults,
  perPage,
  page,
}: ExchangeTableStateProps) => {
  return (
    <ExchangeContextProvider>
      <ExchangesFilterChipBar />
      <ExchangeTableMemoWrapper data={data} />
      <TablePagination
        PER_PAGE={perPage}
        PAGE={page}
        totalResults={totalResults}
        deviceTypeWidth={640}
      />
    </ExchangeContextProvider>
  );
};

export default ExchangeTableState;
