import RankBadge from "@/components/RankBadge";
import React from "react";

type CardIdentifierProps = {
  name: string;
  rank: number;
};

const CardIndetifier = ({ name, rank }: CardIdentifierProps) => {
  const style =
    rank === 1
      ? { border: "none", backgroundColor: "var(--color-gold)" }
      : rank === 2
      ? { border: "none", backgroundColor: "var(--color-silver)" }
      : rank === 3
      ? { border: "none", backgroundColor: "var(--color-bronze)" }
      : {};
  return (
    <div className="flex items-center gap-2 px-2 w-full mt-2">
      <div className="font-body-l font-semibold whitespace-nowrap overflow-hidden text-ellipsis">
        {name}
      </div>
      <RankBadge style={style} rank={rank} />
    </div>
  );
};

export default CardIndetifier;
