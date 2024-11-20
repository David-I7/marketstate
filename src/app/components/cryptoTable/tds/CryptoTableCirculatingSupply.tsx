import ProgressBar from "@/components/ProgressBar";
import React from "react";
import { DynamicTDProps } from "@/data/table/cryptoTable";

const CryptoTableCirculatingSupply = ({
  coin,
  inRangeLarge,
}: DynamicTDProps) => {
  return (
    <td className="">
      <div className="text-right flex flex-col justify-center items-end gap-1">
        {inRangeLarge ? (
          <ProgressBar
            symbol={coin.symbol}
            circulatingSupply={coin.circulating_supply}
            maxSupply={coin.max_supply}
            compact={false}
          />
        ) : (
          <ProgressBar
            symbol={coin.symbol}
            circulatingSupply={coin.circulating_supply}
            maxSupply={coin.max_supply}
          />
        )}
      </div>
    </td>
  );
};

export default CryptoTableCirculatingSupply;
