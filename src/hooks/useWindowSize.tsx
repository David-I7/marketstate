import { useLayoutEffect, useState } from "react";

const useWindowSize = (endSize: number, startSize: number) => {
  const [inRange, setInRange] = useState<boolean>(true);

  const handleSizeChange = () => {
    if (window.innerWidth >= startSize && window.innerWidth < endSize) {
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
