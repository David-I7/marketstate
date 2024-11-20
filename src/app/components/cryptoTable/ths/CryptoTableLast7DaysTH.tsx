import { DynamicTHProps } from "@/data/table/cryptoTable";
import React from "react";

const CryptoTableLast7DaysTH = ({ handleClick, sortOrder }: DynamicTHProps) => {
  return <th className="text-right">Last 7 days</th>;
};

export default CryptoTableLast7DaysTH;
