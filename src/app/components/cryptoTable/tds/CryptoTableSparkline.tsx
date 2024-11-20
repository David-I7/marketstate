import Sparkline from "@/components/Sparkline";
import React from "react";
import { DynamicTDProps } from "@/data/table/cryptoTable";

const CryptoTableSparkline = ({ coin, inRangeLarge }: DynamicTDProps) => {
  return (
    <td className="">
      <Sparkline
        large={inRangeLarge}
        sparklineData={coin.sparkline_in_7d.price}
      />
    </td>
  );
};

export default CryptoTableSparkline;
