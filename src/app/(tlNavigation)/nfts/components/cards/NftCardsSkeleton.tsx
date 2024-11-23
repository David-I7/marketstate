import React from "react";
import CardSkeleton from "./CardSkeleton";

const NftCardsSkeleton = () => {
  const SKELETON_COUNT = 7;
  const cardSkeletons: React.ReactElement[] = [];
  for (let i = 0; i < SKELETON_COUNT; i++) {
    cardSkeletons.push(
      <li key={`card_skeleton_${i}`}>
        <CardSkeleton />
      </li>
    );
  }

  return (
    <ul className="flex justify-center gap-x-4 gap-y-8 flex-wrap">
      {cardSkeletons}
    </ul>
  );
};

export default NftCardsSkeleton;
