"use client";

import { useLayoutEffect, useRef } from "react";

type FearAndGreedTooltipProps = {
  id: string;
};

const FearAndGreedTooltip = ({ id }: FearAndGreedTooltipProps) => {
  const tooltipRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const tooltipRefCurrent = tooltipRef.current!;
    const tooltipParent = tooltipRefCurrent.parentElement;

    const handleTooltipPosition = () => {
      const toolTipPostion = tooltipRefCurrent.getBoundingClientRect();
      const parentPostion = tooltipRefCurrent.getBoundingClientRect();
      const inset = getTooltipPostion(
        toolTipPostion,
        parentPostion,
        window.innerWidth,
        window.innerHeight
      );
      console.log(inset, toolTipPostion);
      // tooltipRefCurrent.style.inset = inset;
    };
    handleTooltipPosition();

    return () => {};
  }, []);

  return (
    <div
      ref={tooltipRef}
      className="absolute bottom-0 translate-y-full left-2/4 -translate-x-2/4 pt-2 z-30"
    >
      <section
        id={id}
        className=" shadow-level-2 bg-surface-container-lowest  w-96 rounded-2xl px-2 py-3 font-body-s"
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
          powered by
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

function getTooltipPostion(
  elementPostion: DOMRect,
  parentPostion: DOMRect,
  windowInnerWidth: number,
  windowInnerHeight: number,
  defaultVertical: "TOP" | "BOTTOM" = "BOTTOM"
) {
  // Positions a tooltip in the top or bottom center relative to parent
  // If center is not available, it position is to the right-0 or left-0 -translate-x-full

  const SMALL_OFFSET = 12;
  const MEDIUM_OFFSET = 12 + 80;
  const LARGE_OFFSET = 24 + 80;
  const toolTipCenter = elementPostion.width - parentPostion.width;

  if (toolTipCenter <= 0) return;

  const CURRENT_OFFSET =
    windowInnerWidth < 768
      ? SMALL_OFFSET
      : windowInnerWidth < 1024
      ? MEDIUM_OFFSET
      : LARGE_OFFSET;

  const topPosition = getTopPostion(
    elementPostion,
    CURRENT_OFFSET,
    defaultVertical
  );
  const rightPosition = getRightPostion(
    parentPostion,
    CURRENT_OFFSET,
    windowInnerWidth
  );
  const bottomPosition = getBottomPostion(
    elementPostion,
    CURRENT_OFFSET,
    windowInnerHeight,
    defaultVertical
  );
  const leftPostion = getLeftPostion(parentPostion, CURRENT_OFFSET);

  const inset = `${topPosition} ${rightPosition} ${bottomPosition} ${leftPostion}`;
  return inset;
}

function getRightPostion(
  elementPostion: DOMRect,
  offset: number,
  windowInnerWidth: number
): string {
  if (elementPostion.right + offset > windowInnerWidth) {
    return `${elementPostion.right + offset - windowInnerWidth}px`;
  }
  return "auto";
}
function getLeftPostion(elementPostion: DOMRect, offset: number): string {
  if (elementPostion.left < offset) {
    return `${offset}px`;
  }
  return "auto";
}
function getTopPostion(
  elementPostion: DOMRect,
  offset: number,
  defaultVertical: "TOP" | "BOTTOM"
): string {
  if (elementPostion.top < offset) {
    return `${offset}px`;
  }
  return defaultVertical === "TOP" ? "0" : "auto";
}
function getBottomPostion(
  elementPostion: DOMRect,
  offset: number,
  windowInnerHeight: number,
  defaultVertical: "TOP" | "BOTTOM"
): string {
  if (elementPostion.bottom + offset > windowInnerHeight) {
    return `${elementPostion.bottom + offset - windowInnerHeight}px`;
  }
  return defaultVertical === "BOTTOM" ? "0" : "auto";
}
