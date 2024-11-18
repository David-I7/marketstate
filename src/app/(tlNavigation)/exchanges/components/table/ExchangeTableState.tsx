import { RelevantExhangeData } from "@/lib/coinMarketCap";
import React from "react";
import ExchangesFilterChipBar from "./ExchangesFilterChipBar";
import ExchangesTable from "./ExchangesTable";
import TablePagination from "@/components/pagination/TablePagination";
import { DEFAULT_TOTAL_RESULTS } from "@/data/api";

type ExchangeTableStateProps = {
  data: RelevantExhangeData;
  perPage: number;
  page: number;
};

const ExchangeTableState = ({ data }: ExchangeTableStateProps) => {
  return (
    <>
      <ExchangesFilterChipBar />
      <ExchangesTable data={data} />
      <TablePagination
        PER_PAGE={25}
        PAGE={1}
        totalResults={DEFAULT_TOTAL_RESULTS}
        deviceTypeWidth={640}
      />
    </>
  );
};

export default ExchangeTableState;
