import React from "react";

type RankBadgeProps = {
  rank: number;
  style?: React.CSSProperties;
};

const RankBadge = ({ rank, style }: RankBadgeProps) => {
  return (
    <div
      style={style}
      className="px-[6px] inline-flex rounded text-on-surface-heading-varient font-body-s border-2 border-outline-varient leading-[20px]"
    >
      #{rank}
    </div>
  );
};

export default RankBadge;
