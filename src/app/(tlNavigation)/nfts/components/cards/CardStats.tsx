import { formatCompactNumber } from "@/utils/numbers";
import React from "react";

type CardStatsProps = {
  owners: number;
  totalSupply: number;
};

const CardStats = ({ owners, totalSupply }: CardStatsProps) => {
  return (
    <div className="flex gap-2 justify-end mt-2 mr-2">
      <div className="flex flex-col items-center">
        <div className="font-body-m font-medium">
          {formatCompactNumber(owners)}
        </div>
        <div className="font-body-xs text-on-surface-body-varient-lowest">
          Owners
        </div>
      </div>
      <div className="flex flex-col items-center">
        <div className="font-body-m font-medium">
          {formatCompactNumber(totalSupply)}
        </div>
        <div className="font-body-xs text-on-surface-body-varient-lowest">
          Total Supply
        </div>
      </div>
    </div>
  );
};

export default CardStats;
