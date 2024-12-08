"use client";

import { getTooltipPostion } from "@/utils/tooltip";
import { useLayoutEffect, useRef } from "react";

type FearAndGreedTooltipProps = {
  id: string;
};

const FearAndGreedTooltip = ({ id }: FearAndGreedTooltipProps) => {
  const tooltipRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const tooltipRefCurrent = tooltipRef.current!;
    const tooltipParent = tooltipRefCurrent.parentElement!;

    const handleTooltipPosition = () => {
      const toolTipPostion = tooltipRefCurrent.getBoundingClientRect();
      const parentPostion = tooltipParent.getBoundingClientRect();
      const inset = getTooltipPostion(
        toolTipPostion,
        parentPostion,
        window.innerWidth,
        window.innerHeight
      );

      tooltipRefCurrent.style.inset = inset;
    };
    handleTooltipPosition();

    return () => {};
  }, []);

  return (
    <div ref={tooltipRef} className="absolute py-2 z-30">
      <section
        id={id}
        className=" shadow-level-2 bg-surface-container-lowest w-96 rounded-2xl px-3 py-4 font-body-s"
      >
        <p className="pb-5">
          When the value is closer to 0, the market is in Extreme Fear, and
          investors have over-sold irrationally.
        </p>
        <p className="pb-5">
          When the value is closer to 100, the market is in Extreme Greed,
          indicating a likely market correction.
        </p>
        <p className="font-body-s flex gap-1 text-on-surface-body-varient-low">
          ⚡powered by
          <a
            className="underline text-primary"
            href="https://alternative.me/crypto/fear-and-greed-index/"
          >
            alternative.me
          </a>{" "}
        </p>
      </section>
    </div>
  );
};

export default FearAndGreedTooltip;
