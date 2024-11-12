import React, { ReactNode } from "react";
import Scrim from "./Scrim";
import { createPortal } from "react-dom";

type MenuProps = {
  children: ReactNode;
  id: string;
  onClickClose: () => void;
  style?: React.CSSProperties;
};

const Menu = ({ style, id, children, onClickClose }: MenuProps) => {
  return (
    <>
      <div
        style={style}
        id={id}
        className="text-on-surface-body rounded-lg shadow-level-2 absolute -bottom-2 translate-y-full left-2/4 -translate-x-2/4 z-30 bg-surface-container-normal "
      >
        {children}
      </div>
      {createPortal(
        <Scrim
          style={{ backgroundColor: "transparent" }}
          onClickClose={onClickClose}
        />,
        document.body
      )}
    </>
  );
};

export default Menu;
