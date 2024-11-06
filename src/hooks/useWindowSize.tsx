import { useLayoutEffect, useState } from "react";

const useWindowSize = (
  endSizeNINCL: number,
  startSizeINCL: number,
  inistialState: boolean = true
) => {
  const [inRange, setInRange] = useState<boolean>(inistialState);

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
      setInRange(true);
    } else {
      setInRange(false);
    }
  };

  useLayoutEffect(() => {
    window.addEventListener("resize", handleSizeChange);

    return () => window.removeEventListener("resize", handleSizeChange);
  }, []);

  return inRange;
}
