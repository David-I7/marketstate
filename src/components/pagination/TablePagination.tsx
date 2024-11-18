"use client";
import PaginationOrder from "./PaginationOrder";
import PerPageBottomSheet from "./PerPageBottomSheet";
import DropDown from "../buttons/DropDown";
import { useRouter } from "next/navigation";
import SmallSizeWrapper from "../SmallSizeWrapper";
import MediumSizeWrapper from "../MediumSizeWrapper";
import PerPageList from "./PerPageList";
import DynamicDropDown from "./DynamicDropDown";

type TablePaginationProps = {
  totalResults: number;
  PER_PAGE: number;
  PAGE: number;
  deviceTypeWidth: 640 | 768 | 1024;
  category?: string;
};

export default function TablePagination({
  totalResults,
  PAGE,
  PER_PAGE,
  deviceTypeWidth,
  category = "",
}: TablePaginationProps) {
  const router = useRouter();

  //If a category is selected do not do pagination
  const totalPages = category ? 1 : Math.ceil(totalResults / PER_PAGE);

  const handleConfirmedSelection = (perPage: number, category: string) => {
    if (PER_PAGE === perPage) return;

    if (!category) router.push(`/?page=1&per_page=${perPage}`);
    else {
      router.push(`/?page=1&per_page=${perPage}&category=${category}`);
    }
  };

  return (
    <section className="flex flex-wrap [@media(min-width:340px)]:justify-between [@media(min-width:340px)]:gap-0 gap-2 justify-center lg:flex-nowrap mt-4 mx-3 lg:mx-6">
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
        <div className="flex gap-2 items-center font-body-xs text-on-surface-body-varient-lowest pr-4">
          Per page
          <DynamicDropDown
            handleConfirmedSelection={handleConfirmedSelection}
            perPage={PER_PAGE}
            category={category}
            deviceTypeWidth={deviceTypeWidth}
          />
        </div>
      </div>
    </section>
  );
}
