"use client";

import TablePagination from "@/components/pagination/TablePagination";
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

const CryptoTableState = () => {
  const {
    page,
    perPage,
    deviceTypeWidth,
    deviceType,
    category,
    paginatedCoins,
    totalResults,
  } = useTableState();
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
      <FilterChipBar
        deviceType={deviceType}
        perPage={perPage}
        category={category}
        startTransition={startTransition}
      />
      {isPending ? (
        <TableSkeleton perPage={perPage} />
      ) : (
        <CryptoTableMemoWrapper data={paginatedCoins} />
      )}

      <TablePagination
        PAGE={page}
        PER_PAGE={perPage}
        deviceTypeWidth={deviceTypeWidth}
        totalResults={totalResults}
        category={category}
      />
    </CryptoTableProvider>
  );
};

export default CryptoTableState;

function useTableState() {
  const { page, perPage, category, paginatedCoins, totalResults, coinIds } =
    useContext(HomeContext);
  const { deviceType, size } = useContext(WindowContext);

  return {
    page,
    perPage,
    deviceTypeWidth: size,
    category,
    paginatedCoins,
    totalResults,
    deviceType,
  };
}
