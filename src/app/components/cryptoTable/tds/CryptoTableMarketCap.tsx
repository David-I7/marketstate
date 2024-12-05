import React from "react";
import { DynamicTDProps } from "@/data/table/cryptoTable";
import { formatCompactNumber, toLocaleString } from "@/utils/numbers";

const CryptoTableMarketCap = ({ coin, inRangeLarge }: DynamicTDProps) => {
  return (
    <td className="text-right ">
      {coin.market_cap > 0
        ? inRangeLarge
          ? `$${toLocaleString(coin.market_cap, 0, 0)}`
          : `$${formatCompactNumber(coin.market_cap)}`
        : null}
      {coin.market_cap === 0 ? "--" : null}
    </td>
  );
};

export default CryptoTableMarketCap;
