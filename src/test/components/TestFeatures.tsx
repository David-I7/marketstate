"use client";
import dynamic from "next/dynamic";
import React from "react";
import CompTwo from "./CompTwo";
const CompOne = dynamic(() => import("./CompOne"));

const TestFeatures = () => {
  return (
    <CompOne>
      hello
      <CompTwo />
    </CompOne>
  );
};

export default TestFeatures;
