import ChipSkeleton from "./ChipSkeleton";
import PaginationSkeleton from "./PaginationSkeleton";
import TableSkeleton from "./TableSkeleton";

import React from "react";

const ContextSkeleton = ({
  perPage,
  chipAmount = 6,
  favorites = true,
}: {
  perPage: number;
  chipAmount?: number;
  favorites?: boolean;
}) => {
  return (
    <section className="mt-6">
      <ChipSkeleton amount={chipAmount} />
      <TableSkeleton favorites={favorites} perPage={perPage} />
      <PaginationSkeleton />
    </section>
  );
};

export default ContextSkeleton;
