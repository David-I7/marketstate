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

const TestFeatures = () => {
  const [order, setOrder] = useState<boolean>(false);
  console.log("comp re-render");
  useLayoutEffect(() => {
    setOrder(true);
    wait(10000);
  }, []);

  return (
    <div className="fixed top-14">
      <h1>Hello world</h1>
      <div>{order === false ? "false" : "true"}</div>
      <button onClick={() => setOrder(!order)}>Change State</button>
    </div>
  );
};

export default TestFeatures;
