import { useEffect } from "react";

const useWindowResize = (handler: () => void | [(e: Event) => void]) => {
  useEffect(() => {
    window.addEventListener("resize", handler);

    return () => window.removeEventListener("resize", handler);
  });
};

export default useWindowResize;
