import React from "react";

type ScrimProps = {
  onClickClose?: () => void;
  style?: React.CSSProperties;
};

const Scrim = ({ onClickClose, style }: ScrimProps) => {
  return (
    <div
      style={style}
      onClick={onClickClose}
      className="fixed inset-0 bg-[rgba(0,0,0,0.3)] z-[29]"
    ></div>
  );
};

export default Scrim;
