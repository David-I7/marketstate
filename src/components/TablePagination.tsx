"use client";
import PaginationOrder from "./PaginationOrder";

import { useSearchParams } from "next/navigation";

type TablePaginationProps = {
  totalResults: number;
};

export default function TablePagination({
  totalResults,
}: TablePaginationProps) {
  const searchParams = useSearchParams();
  const PAGE = searchParams.get("page") ?? "1";
  const PER_PAGE = 25; //on mobile initial state 25
  const totalPages = Math.ceil(totalResults / PER_PAGE);

  return (
    <div className="flex flex-wrap justify-between">
      <div className="min-w-full flex justify-center">
        <ol className="inline-flex items-center gap-2">
          <PaginationOrder page={Number(PAGE)} totalPages={totalPages} />
        </ol>
      </div>
      <p>
        Showing {Number(PAGE) * PER_PAGE - PER_PAGE + 1} -{" "}
        {Number(PAGE) * PER_PAGE < totalResults
          ? Number(PAGE) * PER_PAGE
          : totalResults}{" "}
        out of {totalResults}
      </p>
      <p>{PER_PAGE}</p>
    </div>
  );
}
