import ChipSkeleton from "./ChipSkeleton";
import PaginationSkeleton from "./PaginationSkeleton";
import TableSkeleton from "./TableSkeleton";

import React from "react";

const ContextSkeleton = ({ perPage }: { perPage: number }) => {
  return (
    <section className="mt-6">
      <ChipSkeleton />
      <TableSkeleton perPage={perPage} />
      <PaginationSkeleton />
    </section>
  );
};

export default ContextSkeleton;
