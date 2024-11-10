"use client";

import { RelevantCoinListDataType } from "@/lib/coinGecko";
import TablePagination from "@/components/TablePagination";
import { DEFAULT_TOTAL_RESULTS } from "@/data/api";
import { useContext, useEffect } from "react";
import { HomeContext } from "@/context/HomeContext";
import { WindowContext } from "@/context/WindowContext";
import dynamic from "next/dynamic";
import TableSkeleton from "@/components/TableSkeleton";

const CryptoTableMemoWrapper = dynamic(
  () => import("./CryptoTableMemoWrapper"),
  {
    loading: () => <TableSkeleton perPage={100} />,
    ssr: false,
  }
);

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
      <CryptoTableMemoWrapper data={data} />

      <TablePagination
        PAGE={page}
        PER_PAGE={perPage}
        deviceTypeWidth={deviceTypeWidth}
        totalResults={category ? data.length : DEFAULT_TOTAL_RESULTS}
        category={category}
      />
    </>
  );
};

export default CryptoTableState;

function getTableState() {
  const { page, perPage, category } = useContext(HomeContext);
  const { size } = useContext(WindowContext);

  return { page, perPage, deviceTypeWidth: size, category };
}
