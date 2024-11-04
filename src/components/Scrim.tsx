import React from "react";

type ScrimProps = {
  onClickClose?: () => void;
};

const Scrim = ({ onClickClose }: ScrimProps) => {
  return (
    <div
      onClick={onClickClose}
      className="fixed inset-0 bg-[rgba(0,0,0,0.3)] z-[19]"
    ></div>
  );
};

export default Scrim;
