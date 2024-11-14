"use client";

import InfoModal from "@/components/InfoModal";
import BottomSheet from "@/components/pagination/BottomSheet";

type FearAndGreedInfoBSProps = {
  toggleVisibility: () => void;
  isOpen: boolean;
  id: string;
};

const FearAndGreedInfoBS = ({
  toggleVisibility,
  isOpen,
  id,
}: FearAndGreedInfoBSProps) => {
  return (
    <InfoModal id={id} isOpen={isOpen} toggleVisibility={toggleVisibility}>
      <BottomSheet
        id={id}
        heading="Fear & Greed Index"
        onClickClose={toggleVisibility}
      >
        <section className="h-full flex flex-col gap-6 mt-3 px-6">
          <p>
            When the value is closer to 0, the market is in Extreme Fear, and
            investors have over-sold irrationally.
          </p>
          <p>
            When the value is closer to 100, the market is in Extreme Greed,
            indicating a likely market correction.
          </p>
          <p className="font-body-s h-full flex items-end pb-3 gap-1 text-on-surface-body-varient-low">
            powered by
            <a
              className="underline text-primary"
              href="https://alternative.me/crypto/fear-and-greed-index/"
            >
              alternative.me
            </a>{" "}
          </p>
        </section>
      </BottomSheet>
    </InfoModal>
  );
};

export default FearAndGreedInfoBS;
