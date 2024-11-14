import React, { Dispatch, ReactNode, SetStateAction } from "react";
import Scrim from "./Scrim";
import { createPortal } from "react-dom";

const Dialog = ({
  isOpen,
  toggleDialog,
  children,
  id,
  style,
  hasTransition = false,
}: {
  isOpen: boolean;
  toggleDialog: () => void;
  children: ReactNode;
  id: string;
  style?: React.CSSProperties;
  hasTransition?: boolean;
}) => {
  return (
    <>
      {isOpen && hasTransition && (
        <>
          {createPortal(
            <>
              <div
                style={style}
                id={id}
                className="z-30 flex flex-col fixed top-2/4 left-2/4 -translate-y-2/4 -translate-x-2/4 rounded-[32px] overflow-hidden"
              >
                {children}
              </div>
              <Scrim onClickClose={toggleDialog} />
            </>,
            document.body
          )}
        </>
      )}
      {isOpen && !hasTransition && (
        <>
          <div
            style={style}
            id={id}
            className="z-30 flex flex-col fixed top-2/4 left-2/4 -translate-y-2/4 -translate-x-2/4 p-6 rounded-[32px] shadow-level-2 overflow-hidden"
          >
            {children}
          </div>
          <Scrim onClickClose={toggleDialog} />
        </>
      )}
    </>
  );
};

export default Dialog;
