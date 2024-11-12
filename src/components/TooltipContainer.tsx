"use client";

import React, { ReactElement, useState } from "react";

type TooltipContainerProps = {
  children: ReactElement;
  style?: React.CSSProperties;
  tooltipId: string;
  toolTip: ReactElement;
};

const TooltipContainer = ({
  tooltipId,
  children,
  style,
  toolTip,
}: TooltipContainerProps) => {
  const [isVisible, setIsVisble] = useState<boolean>(false);
  // aria-describedBy points to the id of the tooltip when it becomes visible

  return (
    <div
      onMouseEnter={() => {
        setIsVisble(true);
      }}
      onMouseLeave={() => {
        setIsVisble(false);
      }}
      style={style}
      aria-describedby={isVisible ? tooltipId : ""}
      className="relative"
    >
      {children}
      {isVisible ? toolTip : null}
    </div>
  );
};

export default TooltipContainer;
