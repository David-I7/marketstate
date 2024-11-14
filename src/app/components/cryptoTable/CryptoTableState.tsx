"use client";

import { RelevantCoinListDataType } from "@/lib/coinGecko";
import TablePagination from "@/components/pagination/TablePagination";
import { DEFAULT_TOTAL_RESULTS } from "@/data/api";
import { useContext, useEffect, useTransition } from "react";
import { HomeContext } from "@/context/HomeContext";
import { WindowContext } from "@/context/WindowContext";
import TableSkeleton from "@/components/skeleton/TableSkeleton";
import FilterChipBar from "./CryptoFilterChipBar";
import CryptoTableMemoWrapper from "./CryptoTableMemoWrapper";
import dynamic from "next/dynamic";
import ContextSkeleton from "@/components/skeleton/ContextSkeleton";

const CryptoTableProvider = dynamic(
  () => import("../../context/CryptoTableContext"),
  { ssr: false, loading: () => <ContextSkeleton perPage={100} /> }
);

type CryptoTableStateProps = {
  data: RelevantCoinListDataType[];
};

const CryptoTableState = ({ data }: CryptoTableStateProps) => {
  const { page, perPage, deviceTypeWidth, category } = useTableState();
  const [isPending, startTransition] = useTransition();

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
    <CryptoTableProvider>
      <FilterChipBar startTransition={startTransition} />
      {isPending ? (
        <TableSkeleton perPage={perPage} />
      ) : (
        <CryptoTableMemoWrapper data={data} />
      )}

      <TablePagination
        PAGE={page}
        PER_PAGE={perPage}
        deviceTypeWidth={deviceTypeWidth}
        totalResults={category ? data.length : DEFAULT_TOTAL_RESULTS}
        category={category}
      />
    </CryptoTableProvider>
  );
};

export default CryptoTableState;

function useTableState() {
  const { page, perPage, category } = useContext(HomeContext);
  const { size } = useContext(WindowContext);

  return { page, perPage, deviceTypeWidth: size, category };
}
