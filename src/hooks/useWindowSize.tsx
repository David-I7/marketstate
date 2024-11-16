import { useLayoutEffect, useState } from "react";

const useWindowSize = (
  endSizeNINCL: number,
  startSizeINCL: number,
  inistialState: boolean | number = true
) => {
  let initialValue!: boolean;
  if (typeof inistialState === "number") {
    if (inistialState >= startSizeINCL && inistialState < endSizeNINCL)
      initialValue = true;
    else initialValue = false;
  } else {
    initialValue = inistialState;
  }
  const [inRange, setInRange] = useState<boolean>(initialValue);

  const handleSizeChange = () => {
    if (
      window.innerWidth >= startSizeINCL &&
      window.innerWidth < endSizeNINCL
    ) {
      setInRange(true);
    } else {
      setInRange(false);
    }
  };

  useLayoutEffect(() => {
    handleSizeChange();

    window.addEventListener("resize", handleSizeChange);

    return () => window.removeEventListener("resize", handleSizeChange);
  }, []);

  return inRange;
};

export default useWindowSize;

export function useWindowSizeSsrFalse(
  endSizeNINCL: number,
  startSizeINCL: number
) {
  const [inRange, setInRange] = useState<boolean>(
    window.innerWidth >= startSizeINCL && window.innerWidth < endSizeNINCL
  );

  const handleSizeChange = () => {
    if (
      window.innerWidth >= startSizeINCL &&
      window.innerWidth < endSizeNINCL
    ) {
      if (inRange) return;
      setInRange(true);
    } else {
      if (!inRange) return;
      setInRange(false);
    }
  };

  useLayoutEffect(() => {
    window.addEventListener("resize", handleSizeChange);

    return () => window.removeEventListener("resize", handleSizeChange);
  }, [inRange]);

  return inRange;
}
