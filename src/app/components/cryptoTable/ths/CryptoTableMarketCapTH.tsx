import SortArrow from "@/components/SortArrow";
import { DynamicTHProps } from "@/data/table/cryptoTable";
import React from "react";

const CryptoTableMarketCapTH = ({ handleClick, sortOrder }: DynamicTHProps) => {
  return (
    <th
      onClick={() => handleClick("market_cap")}
      className="text-right cursor-pointer"
    >
      <div className="flex items-center gap-1 justify-end">
        <span className="sort-arrow">
          <SortArrow
            order={sortOrder.field === "market_cap" ? sortOrder.order : "desc"}
            visible={sortOrder.field === "market_cap" ? true : false}
          />
        </span>
        Market Cap
      </div>
    </th>
  );
};

export default CryptoTableMarketCapTH;
