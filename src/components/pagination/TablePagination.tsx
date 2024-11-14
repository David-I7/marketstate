"use client";
import PaginationOrder from "./PaginationOrder";
import PerPageBottomSheet from "./PerPageBottomSheet";
import DropDown from "../buttons/DropDown";
import { useRouter } from "next/navigation";
import SmallSizeWrapper from "../SmallSizeWrapper";
import MediumSizeWrapper from "../MediumSizeWrapper";
import Menu from "../Menu";
import PerPageList from "./PerPageList";

type TablePaginationProps = {
  totalResults: number;
  PER_PAGE: number;
  PAGE: number;
  deviceTypeWidth: 640 | 768 | 1024;
  category: string;
};

export default function TablePagination({
  totalResults,
  PAGE,
  PER_PAGE,
  deviceTypeWidth,
  category,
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
          <MediumSizeWrapper>
            <DropDown
              containerClass="max-h-8"
              style={{
                paddingRight: "4px",
                paddingLeft: "8px",
                gap: "4px",
                zIndex: 30,
              }}
              label={PER_PAGE.toString()}
            >
              <PerPageList
                perPage={PER_PAGE}
                handleConfirmedSelection={handleConfirmedSelection}
                category={category}
                id={"SET_BY_PARENT"}
                onClickClose={() => {}}
              />
            </DropDown>
          </MediumSizeWrapper>
          <SmallSizeWrapper>
            <DropDown
              style={{ paddingRight: "4px", paddingLeft: "8px", gap: "4px" }}
              label={PER_PAGE.toString()}
            >
              <PerPageBottomSheet
                size={deviceTypeWidth}
                onClickClose={() => {}}
                handleConfirmedSelection={handleConfirmedSelection}
              />
            </DropDown>
          </SmallSizeWrapper>
        </div>
      </div>
    </section>
  );
}
