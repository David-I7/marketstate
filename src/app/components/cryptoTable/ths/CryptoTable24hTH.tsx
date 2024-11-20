import SortArrow from "@/components/SortArrow";
import { DynamicTHProps } from "@/data/table/cryptoTable";
import React from "react";

const CryptoTable24hTH = ({ handleClick, sortOrder }: DynamicTHProps) => {
  return (
    <th
      onClick={() => handleClick("price_change_percentage_24h")}
      className="text-right cursor-pointer"
    >
      <div className="flex items-center gap-1 justify-end">
        <span className="sort-arrow">
          <SortArrow
            order={
              sortOrder.field === "price_change_percentage_24h"
                ? sortOrder.order
                : "desc"
            }
            visible={
              sortOrder.field === "price_change_percentage_24h" ? true : false
            }
          />
        </span>
        24h%
      </div>
    </th>
  );
};

export default CryptoTable24hTH;
