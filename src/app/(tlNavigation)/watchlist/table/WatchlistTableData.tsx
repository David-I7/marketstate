import { getCoinList } from "@/lib/coinGecko";
import React from "react";
import WatchlistDynamicImport from "./WatchlistDynamicImport";
import WindowProvider from "@/context/WindowContext";

const WatchlistTableData = async () => {
  const { data, error } = await getCoinList();
  if (error) throw error;

  return (
    <WindowProvider deviceType={"pc"}>
      <WatchlistDynamicImport data={data!} />
    </WindowProvider>
  );
};

export default WatchlistTableData;
