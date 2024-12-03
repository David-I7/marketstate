import DynamicDropDown from "@/components/pagination/DynamicDropDown";

import React from "react";
import PaginationOrder from "./PaginationOrderClient";

type TablePaginationProps = {
  totalResults: number;
  PAGE: number;
  PER_PAGE: number;
  handlePerPageChange: (perPage: number) => void;
  handlePageChange: (page: number) => void;
};

const TablePaginationClient = ({
  totalResults,
  PAGE,
  PER_PAGE,
  handlePerPageChange,
  handlePageChange,
}: TablePaginationProps) => {
  //If a category is selected do not do pagination
  const totalPages = Math.ceil(totalResults / PER_PAGE);

  return (
    <section className="flex flex-wrap table-pagination-client [@media(min-width:340px)]:justify-between [@media(min-width:340px)]:gap-0 gap-2 justify-center mt-4 mx-3">
      <div className="min-w-full pb-2 flex justify-center">
        <ol className="inline-flex items-center gap-2">
          <PaginationOrder
            handleClick={handlePageChange}
            page={PAGE}
            perPage={PER_PAGE}
            totalPages={totalPages}
          />
        </ol>
      </div>
      <p className="grid place-content-center font-body-xs-responsive text-on-surface-body-varient-lowest pl-4">
        Showing {Number(PAGE) * PER_PAGE - PER_PAGE + 1} -{" "}
        {Number(PAGE) * PER_PAGE < totalResults
          ? Number(PAGE) * PER_PAGE
          : totalResults}{" "}
        out of {totalResults}
      </p>
      <div>
        <div className="flex gap-2 items-center font-body-xs text-on-surface-body-varient-lowest pr-4">
          Per page
          <DynamicDropDown
            handleConfirmedSelection={handlePerPageChange}
            perPage={PER_PAGE}
            category={""}
            deviceTypeWidth={640}
          />
        </div>
      </div>
    </section>
  );
};

export default TablePaginationClient;
