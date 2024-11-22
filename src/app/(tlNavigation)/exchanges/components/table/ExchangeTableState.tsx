"use client";
import { PaginatedExchangeData } from "@/lib/coinMarketCap";
import React, { useContext } from "react";
import ExchangesFilterChipBar from "./ExchangesFilterChipBar";
import TablePagination from "@/components/pagination/TablePagination";
import ExchangeTableMemoWrapper from "./ExchangeTableMemoWrapper";
import dynamic from "next/dynamic";
import ContextSkeleton from "@/components/skeleton/ContextSkeleton";
import { WindowContext } from "@/context/WindowContext";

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
  const { size } = useContext(WindowContext);
  return (
    <ExchangeContextProvider>
      <ExchangesFilterChipBar />
      <ExchangeTableMemoWrapper data={data} />
      <TablePagination
        PER_PAGE={perPage}
        PAGE={page}
        totalResults={totalResults}
        deviceTypeWidth={size}
      />
    </ExchangeContextProvider>
  );
};

export default ExchangeTableState;
