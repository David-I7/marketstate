"use client";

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
      console.log(inset, toolTipPostion);

      tooltipRefCurrent.style.inset = inset;
    };
    handleTooltipPosition();

    return () => {};
  }, []);

  return (
    <div ref={tooltipRef} className="absolute bottom-0 pt-2 z-30">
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

type Inset = {
  top: number | null;
  left: number | null;
  bottom: number | null;
  right: number | null;
};

function getTooltipPostion(
  elementPostion: DOMRect,
  parentPostion: DOMRect,
  windowInnerWidth: number,
  windowInnerHeight: number
) {
  const SMALL_OFFSET = 12 + 8;
  const LARGE_OFFSET = 24 + 8;
  const toolTipOverflow = elementPostion.width - parentPostion.width;

  const toolTipOverflowRight = Math.round(toolTipOverflow / 2);
  const toolTipHeight = elementPostion.height;

  console.log(elementPostion.width, parentPostion, toolTipHeight);
  const defaultPosition: Inset = {
    top: null,
    bottom: -toolTipHeight,
    left: -toolTipOverflowRight,
    right: -toolTipOverflowRight,
  };

  if (toolTipOverflow <= 0) convertToInset(defaultPosition);

  const CURRENT_OFFSET = windowInnerWidth < 1024 ? SMALL_OFFSET : LARGE_OFFSET;

  const rightOverflow = getRightOverflow(
    parentPostion,
    toolTipOverflowRight,
    CURRENT_OFFSET,
    windowInnerWidth
  );

  const leftOverflow = getLeftOverflow(
    parentPostion,
    toolTipOverflowRight,
    CURRENT_OFFSET
  );

  if (rightOverflow && leftOverflow) {
    //there is never a scenario where rightoverflow is greater than left if they are both present, only by 1px max bc of rounding errors
    //do nothing here as default position is good (center)
  } else if (rightOverflow) {
    defaultPosition.right = -toolTipOverflowRight - rightOverflow;
    defaultPosition.left = -toolTipOverflowRight + rightOverflow;
  } else if (leftOverflow) {
    defaultPosition.left = -toolTipOverflowRight + leftOverflow;
    defaultPosition.right = -toolTipOverflowRight - leftOverflow;
  }

  const bottomOverflow = getBottomOverflow(
    parentPostion,
    toolTipHeight,
    CURRENT_OFFSET,
    windowInnerHeight
  );

  // if I have a bottom overflow, check top overflow, if top is also overflowing just put it at the bottom (default) else put it at the top
  if (bottomOverflow) {
    const topOverflow = getTopOverflow(
      parentPostion,
      toolTipHeight,
      CURRENT_OFFSET
    );
    if (!topOverflow) {
      defaultPosition.top = -toolTipHeight;
      defaultPosition.bottom = null;
    }
  }

  return convertToInset(defaultPosition);
}

function convertToInset(inset: Inset): string {
  return `${inset.top !== null ? inset.top + "px" : "auto"} ${
    inset.right !== null ? inset.right + "px" : "auto"
  } ${inset.bottom !== null ? inset.bottom + "px" : "auto"} ${
    inset.left !== null ? inset.left + "px" : "auto"
  }`;
}

function getRightOverflow(
  parentPostion: DOMRect,
  childOverflow: number,
  offset: number,
  windowInnerWidth: number
): number | null {
  const rightOverflow =
    windowInnerWidth - (parentPostion.right + offset + childOverflow);

  if (rightOverflow < 0) return rightOverflow;

  return null;
}
function getLeftOverflow(
  parentPostion: DOMRect,
  childOverflow: number,
  offset: number
): number | null {
  const leftOverflow = offset - (parentPostion.left + childOverflow);

  if (leftOverflow > 0) return leftOverflow;

  return null;
}
function getTopOverflow(
  parentPostion: DOMRect,
  childHeight: number,
  offset: number
): number | null {
  const topOverflow = offset - (parentPostion.top - childHeight);

  if (topOverflow > 0) return topOverflow;

  return null;
}
function getBottomOverflow(
  parentPostion: DOMRect,
  childHeight: number,
  offset: number,
  windowInnerHeight: number
): number | null {
  const bottomOverflow =
    windowInnerHeight - (parentPostion.bottom + childHeight + offset);

  if (bottomOverflow < 0) return bottomOverflow;

  return null;
}
