"use client";
import { WindowContext } from "@/context/WindowContext";
import useWindowSize from "@/hooks/useWindowSize";
import React, { ReactNode, useContext } from "react";

type SmallSizeWrapperProps = {
  children: ReactNode;
};

const SmallSizeWrapper = ({ children }: SmallSizeWrapperProps) => {
  const { size } = useContext(WindowContext);
  const inRange = useWindowSize(768, 0, size);

  return inRange ? children : null;
};

export default SmallSizeWrapper;
