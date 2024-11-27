"use client";
import React, {
  ReactElement,
  ReactNode,
  useEffect,
  useLayoutEffect,
  useState,
} from "react";
import CompOne from "./CompOne";
import CompTwo from "./CompTwo";
import { wait } from "@/utils/devUtlis";
import FilterChipBar from "@/app/components/cryptoTable/CryptoFilterChipBar";

const TestFeatures = () => {
  return (
    <FilterChipBar
      deviceType="pc"
      perPage={25}
      category=""
      startTransition={() => {}}
    />
  );
};

export default TestFeatures;
