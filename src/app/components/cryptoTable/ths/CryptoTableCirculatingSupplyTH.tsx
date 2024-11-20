import { DynamicTHProps } from "@/data/table/cryptoTable";
import React from "react";

const CryptoTableCirculatingSupplyTH = ({
  handleClick,
  sortOrder,
}: DynamicTHProps) => {
  return <th className="text-right">Circulating supply</th>;
};

export default CryptoTableCirculatingSupplyTH;
