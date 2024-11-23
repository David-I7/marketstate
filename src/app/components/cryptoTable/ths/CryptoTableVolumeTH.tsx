import SortArrow from "@/components/SortArrow";
import { DynamicTHProps } from "@/data/table/cryptoTable";
import React from "react";

const CryptoTableVolumeTH = ({ handleClick, sortOrder }: DynamicTHProps) => {
  return (
    <th
      onClick={() => handleClick("total_volume")}
      className="text-right cursor-pointer"
    >
      <div className="flex items-center gap-1 justify-end">
        <span className="sort-arrow">
          <SortArrow
            order={
              sortOrder.field === "total_volume" ? sortOrder.order : "desc"
            }
            visible={sortOrder.field === "total_volume" ? true : false}
          />
        </span>
        Volume {`(24h)`}
      </div>
    </th>
  );
};

export default CryptoTableVolumeTH;
