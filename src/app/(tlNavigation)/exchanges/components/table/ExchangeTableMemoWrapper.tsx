"use client";
import React, { useContext } from "react";
import ExchangesTable from "./ExchangesTable";
import { PaginatedExchangeData } from "@/lib/coinMarketCap";
import { ExchangeContext } from "../../context/ExchangeTableContext";

const ExchangeTableMemoWrapper = ({
  data,
}: {
  data: PaginatedExchangeData[];
}) => {
  const {
    reducer: [state, dispatch],
  } = useContext(ExchangeContext);

  return <ExchangesTable data={data} initialMetrics={state.initialMetrics} />;
};

export default ExchangeTableMemoWrapper;
