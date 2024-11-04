"use client";

import useWindowSize from "@/hooks/useWindowSize";
import { ReactNode } from "react";

const HighlightsSizeWrapper = ({
  children,
  endSize,
  startSize,
}: {
  children: ReactNode;
  endSize: number;
  startSize: number;
}) => {
  const inRange = useWindowSize(endSize, startSize);

  return inRange ? children : null;
};

export default HighlightsSizeWrapper;
