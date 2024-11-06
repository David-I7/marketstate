"use client";
import PaginationOrder from "./PaginationOrder";
import PerPageBottomSheet from "./PerPageBottomSheet";
import DropDown from "./DropDown";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

type TablePaginationProps = {
  totalResults: number;
  PER_PAGE: number;
  PAGE: number;
  deviceTypeWidth: 640 | 768 | 1024;
};

export default function TablePagination({
  totalResults,
  PAGE,
  PER_PAGE,
  deviceTypeWidth,
}: TablePaginationProps) {
  const router = useRouter();

  const totalPages = Math.ceil(totalResults / PER_PAGE);

  const handleConfirmedSelection = (perPage: number) => {
    if (PER_PAGE === perPage) return;
    router.push(`/?page=1&per_page=${perPage}`);
  };

  return (
    <section className="flex flex-wrap justify-between lg:flex-nowrap mt-4">
      <div className="min-w-full pb-2 flex justify-center lg:min-w-[auto] lg:pb-0">
        <ol className="inline-flex items-center gap-2">
          <PaginationOrder
            perPage={PER_PAGE}
            page={PAGE}
            totalPages={totalPages}
          />
        </ol>
      </div>
      <p className="grid place-content-center font-body-xs-responsive text-on-surface-body-varient-lowest pl-4 lg:order-first">
        Showing {Number(PAGE) * PER_PAGE - PER_PAGE + 1} -{" "}
        {Number(PAGE) * PER_PAGE < totalResults
          ? Number(PAGE) * PER_PAGE
          : totalResults}{" "}
        out of {totalResults}
      </p>
      <div>
        <p className=" flex gap-2 items-center font-body-xs text-on-surface-body-varient-lowest pr-4">
          Per page
          <DropDown label={PER_PAGE.toString()}>
            <PerPageBottomSheet
              size={deviceTypeWidth}
              onClickClose={() => {}}
              handleConfirmedSelection={handleConfirmedSelection}
            />
          </DropDown>
        </p>
      </div>
    </section>
  );
}
