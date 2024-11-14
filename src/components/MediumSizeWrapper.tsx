"use client";
import { WindowContext } from "@/context/WindowContext";
import useWindowSize from "@/hooks/useWindowSize";
import React, { ReactNode, useContext } from "react";

type MediumSizeWrapperProps = {
  children: ReactNode;
};

const MediumSizeWrapper = ({ children }: MediumSizeWrapperProps) => {
  const { size } = useContext(WindowContext);
  const inRange = useWindowSize(Number.POSITIVE_INFINITY, 768, size);

  return inRange ? children : null;
};

export default MediumSizeWrapper;
