import SortArrow from "@/components/SortArrow";
import { DynamicTHProps } from "@/data/table/cryptoTable";
import React from "react";

const CryptoTable1hTH = ({ handleClick, sortOrder }: DynamicTHProps) => {
  return (
    <th
      onClick={() => handleClick("price_change_percentage_1h_in_currency")}
      className="text-right cursor-pointer"
    >
      <div className="flex items-center gap-1 justify-end">
        <span className="sort-arrow">
          <SortArrow
            order={
              sortOrder.field === "price_change_percentage_1h_in_currency"
                ? sortOrder.order
                : "desc"
            }
            visible={
              sortOrder.field === "price_change_percentage_1h_in_currency"
                ? true
                : false
            }
          />
        </span>
        1h%
      </div>
    </th>
  );
};

export default CryptoTable1hTH;
