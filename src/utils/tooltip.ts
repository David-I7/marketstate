import { MouseEvent } from "react";

type Inset = {
  top: number | null;
  left: number | null;
  bottom: number | null;
  right: number | null;
};

export function getTooltipPostion(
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

  const defaultPosition: Inset = {
    top: null,
    bottom: -toolTipHeight,
    left: -toolTipOverflowRight,
    right: -toolTipOverflowRight,
  };

  if (toolTipOverflow <= 0) convertToInset(defaultPosition);

  const CURRENT_OFFSET = windowInnerWidth < 768 ? SMALL_OFFSET : LARGE_OFFSET;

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

export function onMouseMoveHeatmap(e: MouseEvent): void {
  const tooltipContainer = e.currentTarget as HTMLDivElement;
  const tooltipContainerPosition = tooltipContainer.getBoundingClientRect()!;
  const tooltip = tooltipContainer.children[1] as HTMLDivElement | undefined;
  if (!tooltip) return;

  const viewportCenter = Math.floor(window.innerWidth / 2);
  const offsetX = 16;
  const offsetY = 24;

  //left and right

  if (e.clientX <= viewportCenter) {
    const position = e.clientX + tooltip.offsetWidth + offsetX;
    if (position > window.innerWidth) {
      const offset = position - window.innerWidth;
      tooltip.style.left = `${e.clientX - offset}px`;
    } else {
      tooltip.style.left = `${e.clientX + offsetX}px`;
    }
  } else if (e.clientX > viewportCenter) {
    const position = e.clientX - tooltip.offsetWidth - offsetX;
    if (position < 0) {
      tooltip.style.left = `${e.clientX - tooltip.offsetWidth - position}px`;
    } else {
      tooltip.style.left = `${e.clientX - tooltip.offsetWidth - offsetX / 2}px`;
    }
  }

  //top and bottom

  if (e.clientY + tooltip.offsetHeight + offsetY > window.innerHeight) {
    //bottom overflow at this point, check top overflow. If both are overflowing default to bottom

    if (e.clientY - tooltip.offsetHeight - offsetY < 0) {
      //top overflow, set default to bottom
      tooltip.style.top = `${e.clientY + offsetY}px`;
    } else {
      tooltip.style.top = `${e.clientY - tooltip.offsetHeight}px`;
    }
  } else {
    tooltip.style.top = `${e.clientY + offsetY}px`;
  }
}
