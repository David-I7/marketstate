import React from "react";

type ScrimProps = {
  onClickClose?: () => void;
  style?: React.CSSProperties;
  customClass?: string;
};

const Scrim = ({ onClickClose, style, customClass }: ScrimProps) => {
  return (
    <div
      style={style}
      onClick={onClickClose}
      className={`${customClass} fixed inset-0 bg-[rgba(0,0,0,0.3)] z-[29]`}
    ></div>
  );
};

export default Scrim;
