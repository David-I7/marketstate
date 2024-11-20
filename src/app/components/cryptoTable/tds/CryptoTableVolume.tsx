import {
  formatCompactNumber,
  toLocaleString,
  toNativeCurrencyCompact,
} from "@/utils/numbers";
import React from "react";
import { DynamicTDProps } from "@/data/table/cryptoTable";

const CryptoTableVolume = ({ coin, inRangeLarge }: DynamicTDProps) => {
  return (
    <td className="">
      <div className="flex flex-col items-end gap-1">
        {inRangeLarge
          ? `$${toLocaleString(coin.total_volume, 0, 0)}`
          : `$${formatCompactNumber(coin.total_volume)}`}
        <span className="text-on-surface-body-varient-lowest font-body-xs text-nowrap">
          {toNativeCurrencyCompact(
            coin.total_volume,
            coin.current_price,
            coin.symbol.toLocaleUpperCase()
          )}
        </span>
      </div>
    </td>
  );
};

export default CryptoTableVolume;
