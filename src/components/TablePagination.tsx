"use client";
import PaginationOrder from "./PaginationOrder";
import { useSearchParams } from "next/navigation";
import PerPageBottomSheet from "./PerPageBottomSheet";
import DropDown from "./DropDown";
import { useContext } from "react";
import { WindowContext } from "@/context/WindowContext";
import { useRouter } from "next/navigation";

type TablePaginationProps = {
  totalResults: number;
};

export default function TablePagination({
  totalResults,
}: TablePaginationProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const PAGE = searchParams.get("page") ?? "1";
  const deviceTypeWidth = useContext(WindowContext);
  const PER_PAGE =
    deviceTypeWidth === 640 ? 25 : deviceTypeWidth === 768 ? 50 : 100;
  const totalPages = Math.ceil(totalResults / PER_PAGE);

  const handleConfirmedSelection = (per_page: number) => {
    if (PER_PAGE === per_page) return;
    router.push(`/?per_page=${per_page}`);
  };

  return (
    <section className="flex flex-wrap justify-between lg:flex-nowrap mt-4">
      <div className="min-w-full pb-2 flex justify-center lg:min-w-[auto] lg:pb-0">
        <ol className="inline-flex items-center gap-2">
          <PaginationOrder page={Number(PAGE)} totalPages={totalPages} />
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
