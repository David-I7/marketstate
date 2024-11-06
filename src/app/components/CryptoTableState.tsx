"use client";

import { RelevantCoinListDataType } from "@/lib/coinGecko";
import TablePagination from "@/components/TablePagination";
import { DEFAULT_TOTAL_RESULTS } from "@/data/api";
import { useContext, useEffect } from "react";
import { HomeContext } from "@/context/HomeContext";
import { WindowContext } from "@/context/WindowContext";
import dynamic from "next/dynamic";

const CryptoTable = dynamic(() => import("./CryptoTable"), { ssr: false });

type CryptoTableStateProps = {
  data: RelevantCoinListDataType[];
};

const CryptoTableState = ({ data }: CryptoTableStateProps) => {
  const { page, perPage, deviceTypeWidth } = getPagePerPageAndDeviceWidth();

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
      <CryptoTable deviceTypeWidth={deviceTypeWidth} data={data} />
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

function getPagePerPageAndDeviceWidth() {
  const { page, perPage } = useContext(HomeContext);
  const deviceTypeWidth = useContext(WindowContext);

  return { page, perPage, deviceTypeWidth };
}
