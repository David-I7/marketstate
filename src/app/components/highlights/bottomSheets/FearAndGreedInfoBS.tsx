"use client";

import BottomSheet from "@/components/pagination/BottomSheet";

type FearAndGreedInfoBSProps = {
  toggleVisibility: () => void;
  id: string;
};

const FearAndGreedInfoBS = ({
  toggleVisibility,
  id,
}: FearAndGreedInfoBSProps) => {
  return (
    <BottomSheet
      id={id}
      heading="Fear & Greed Index"
      onClickClose={toggleVisibility}
    >
      <section className="h-full flex flex-col gap-[21px] mt-3 px-6">
        <p>
          When the value is closer to 0, the market is in Extreme Fear, and
          investors have over-sold irrationally.
        </p>
        <p>
          When the value is closer to 100, the market is in Extreme Greed,
          indicating a likely market correction.
        </p>
        <p className="font-body-s h-full flex items-end pb-3 gap-1 text-on-surface-body-varient-low">
          ⚡powered by
          <a
            className="underline text-primary"
            href="https://alternative.me/crypto/fear-and-greed-index/"
          >
            alternative.me
          </a>{" "}
        </p>
      </section>
    </BottomSheet>
  );
};

export default FearAndGreedInfoBS;
