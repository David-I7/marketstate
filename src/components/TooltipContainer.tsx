"use client";

import React, { MouseEvent, ReactElement } from "react";

type TooltipContainerProps = {
  children: ReactElement;
  style?: React.CSSProperties;
  tooltipId: string;
  toolTip: ReactElement;
  isOpen: boolean;
  toggleVisibility: (value?: boolean) => void;
  onMouseMove?: (e: MouseEvent) => void;
};

const TooltipContainer = ({
  tooltipId,
  children,
  style,
  toolTip,
  toggleVisibility,
  isOpen,
  onMouseMove,
}: TooltipContainerProps) => {
  // aria-describedBy points to the id of the tooltip when it becomes visible

  return (
    <div
      onMouseMove={onMouseMove}
      onMouseEnter={() => {
        toggleVisibility(true);
      }}
      onMouseLeave={() => {
        toggleVisibility(false);
      }}
      style={style}
      aria-describedby={isOpen ? tooltipId : ""}
      className="relative"
    >
      {children}
      {isOpen ? toolTip : null}
    </div>
  );
};

export default TooltipContainer;
