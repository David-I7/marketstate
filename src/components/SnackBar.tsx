import React, { useEffect, useLayoutEffect, useRef, useState } from "react";

type SnackBarProps = {
  onClose: () => void;
  message: string;
};

const SnackBar = ({ message, onClose }: SnackBarProps) => {
  const snackBarRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const SMALLOFFSET = 12;
    const LARGEOFFSET = 24;

    const handleSnackBarPosition = () => {
      const snackBarWidth = snackBarRef.current!.offsetWidth;
      const windowSize = window.innerWidth;
      // 40=FAB width, 12 is its distance from the edge on sm screen, 16 is margin from it
      const FABOffset =
        windowSize >= 768 ? 40 + LARGEOFFSET + 16 : 40 + SMALLOFFSET + 16;

      //
      const snackBarWidthTotal =
        windowSize < 768
          ? snackBarWidth + SMALLOFFSET
          : snackBarWidth + LARGEOFFSET;
      if (snackBarWidthTotal - (windowSize - FABOffset) >= 0) {
        snackBarRef.current!.style.bottom = `${FABOffset}px`;
      } else {
        snackBarRef.current!.style.bottom = `${
          windowSize < 768 ? SMALLOFFSET : LARGEOFFSET
        }px`;
      }
    };

    handleSnackBarPosition();
    window.addEventListener("resize", handleSnackBarPosition);

    return () => window.removeEventListener("resize", handleSnackBarPosition);
  }, [onClose]);

  useEffect(() => {
    const snackBarRefCurrent = snackBarRef.current!;

    snackBarRefCurrent.classList.remove("hideSnackBar");
    snackBarRefCurrent.classList.add("showSnackBar"); // start snackbar animation

    let innerTimeout: NodeJS.Timeout;

    const hideSnackBar = setTimeout(() => {
      snackBarRefCurrent.classList.add("hideSnackBar");
      innerTimeout = setTimeout(() => {
        onClose();
      }, 200);
    }, 7800);

    return () => {
      clearTimeout(hideSnackBar);
      clearTimeout(innerTimeout);
    }; // Cleanup if the component unmounts
  }, [onClose]);
  return (
    <div
      ref={snackBarRef}
      className="font-body-s fixed mx-3 md:ml-[92px] lg:mr-6 lg:ml-[104px] bottom-3 left-0  shadow-level-2 rounded-lg min-h-12 w-fit flex items-center px-3 py-1 bg-inverse-surface text-inverse-on-surface z-20"
    >
      {message}
    </div>
  );
};

export default SnackBar;
