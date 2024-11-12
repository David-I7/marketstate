"use client";
import React, { ReactElement, ReactNode, useEffect, useState } from "react";
import CompOne from "./CompOne";
import CompTwo from "./CompTwo";

const TestFeatures = () => {
  const [order, setOrder] = useState<number[]>([1, 2]);
  console.log("comp re-render");
  useEffect(() => {
    console.log("effect running");
  }, [order]);

  return (
    <>
      <div></div>
      <button onClick={() => setOrder([...order.reverse()])}>
        Change State
      </button>
    </>
  );
};

export default TestFeatures;
