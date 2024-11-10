"use client";

import InfoModal from "@/components/InfoModal";
import BottomSheet from "@/components/BottomSheet";

const FearAndGreedInfoBS = () => {
  return (
    <InfoModal>
      <BottomSheet heading="Fear & Greed Index" onClickClose={() => {}}>
        <section className="h-full flex flex-col gap-6 mt-3 px-6">
          <p>
            When the value is closer to 0, the market is in Extreme Fear, and
            investors have over-sold irrationally.
          </p>
          <p>
            When the value is closer to 100, the market is in Extreme Greed,
            indicating a likely market correction.
          </p>
          <p>
            MarketState uses data provided by{" "}
            <a
              className="underline text-primary"
              href="https://alternative.me/crypto/fear-and-greed-index/"
            >
              alternative.me
            </a>{" "}
            to display the most up to date Fear & Greed Index.
          </p>
        </section>
      </BottomSheet>
    </InfoModal>
  );
};

export default FearAndGreedInfoBS;
