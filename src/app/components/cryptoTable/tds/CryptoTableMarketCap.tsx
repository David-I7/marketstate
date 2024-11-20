import React from "react";
import { DynamicTDProps } from "@/data/table/cryptoTable";
import { formatCompactNumber, toLocaleString } from "@/utils/numbers";

const CryptoTableMarketCap = ({ coin, inRangeLarge }: DynamicTDProps) => {
  return (
    <td className="text-right ">
      {inRangeLarge
        ? `$${toLocaleString(coin.market_cap, 0, 0)}`
        : `$${formatCompactNumber(coin.market_cap)}`}
    </td>
  );
};

export default CryptoTableMarketCap;
