import React from "react";
import { useContext } from "react";
import { CryptoTableContext } from "../../context/CryptoTableContext";
import { RelevantCoinListDataType } from "@/lib/coinGecko";

import CryptoTable from "./CryptoTable";
const CryptoTableMemoWrapper = ({
  data,
}: {
  data: RelevantCoinListDataType[];
}) => {
  const {
    reducer: [state, dispatch],
  } = useContext(CryptoTableContext);

  return <CryptoTable initialMetrics={state.initialMetrics} data={data} />;
};

export default CryptoTableMemoWrapper;
