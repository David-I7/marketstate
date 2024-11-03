"use client";
import PaginationOrder from "./PaginationOrder";
import { useSearchParams } from "next/navigation";
import PerPageBottomSheet from "./PerPageBottomSheet";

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
    <section className="flex flex-wrap justify-between lg:flex-nowrap">
      <div className="min-w-full flex justify-center lg:min-w-[auto]">
        <ol className="inline-flex items-center gap-2">
          <PaginationOrder page={Number(PAGE)} totalPages={totalPages} />
        </ol>
      </div>
      <p className="font-body-xs-responsive text-on-surface-body-varient-lowest pl-4 lg:order-first">
        Showing {Number(PAGE) * PER_PAGE - PER_PAGE + 1} -{" "}
        {Number(PAGE) * PER_PAGE < totalResults
          ? Number(PAGE) * PER_PAGE
          : totalResults}{" "}
        out of {totalResults}
      </p>
      <div>
        <p className="font-body-xs text-on-surface-body-varient-lowest pr-4">
          {PER_PAGE}
        </p>
      </div>
    </section>
  );
}
