"use client";

import { RelevantCoinListDataType } from "@/lib/coinGecko";
import TablePagination from "@/components/TablePagination";
import { DEFAULT_TOTAL_RESULTS } from "@/data/api";
import { Suspense, useContext, useEffect } from "react";
import { HomeContext } from "@/context/HomeContext";
import { WindowContext } from "@/context/WindowContext";
import dynamic from "next/dynamic";
import { lazy } from "react";
import TableSkeleton from "@/components/TableSkeleton";

const CryptoTable = lazy(() => import("./CryptoTable"));

type CryptoTableStateProps = {
  data: RelevantCoinListDataType[];
};

const CryptoTableState = ({ data }: CryptoTableStateProps) => {
  const { page, perPage, deviceTypeWidth, category } = getTableState();

  useEffect(() => {
    if (page === 1) {
      return;
    }

    const updatedSearchParams = new URLSearchParams({
      page: page.toString(),
      per_page: perPage.toString(),
    });

    window.history.replaceState(null, "", `?${updatedSearchParams.toString()}`);
  }, []);

  return (
    <>
      <Suspense
        key={`page=${page}&per_page=${perPage}&category=${category}`}
        fallback={<TableSkeleton perPage={perPage} />}
      >
        <CryptoTable deviceTypeWidth={deviceTypeWidth} data={data} />
      </Suspense>

      <TablePagination
        PAGE={page}
        PER_PAGE={perPage}
        deviceTypeWidth={deviceTypeWidth}
        totalResults={DEFAULT_TOTAL_RESULTS}
      />
    </>
  );
};

export default CryptoTableState;

function getTableState() {
  const { page, perPage, category } = useContext(HomeContext);
  const deviceTypeWidth = useContext(WindowContext);

  return { page, perPage, deviceTypeWidth, category };
}
