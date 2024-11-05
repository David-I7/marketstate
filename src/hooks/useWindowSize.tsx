import { useLayoutEffect, useState } from "react";

const useWindowSize = (endSizeNINCL: number, startSizeINCL: number) => {
  const [inRange, setInRange] = useState<boolean>(true);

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
