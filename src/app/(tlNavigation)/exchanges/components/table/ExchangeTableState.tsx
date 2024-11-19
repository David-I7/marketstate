import {
  PaginatedExchangeData,
  RelevantExhangeData,
} from "@/lib/coinMarketCap";
import React from "react";
import ExchangesFilterChipBar from "./ExchangesFilterChipBar";
import ExchangesTable from "./ExchangesTable";
import TablePagination from "@/components/pagination/TablePagination";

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
    <>
      <ExchangesFilterChipBar />
      <ExchangesTable perPage={perPage} page={page} data={data} />
      <TablePagination
        PER_PAGE={perPage}
        PAGE={page}
        totalResults={totalResults}
        deviceTypeWidth={640}
      />
    </>
  );
};

export default ExchangeTableState;
