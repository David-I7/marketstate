import React, { ReactNode } from "react";

type CompOneProps = {
  children: ReactNode;
};

const CompOne = ({ children }: CompOneProps) => {
  const windowInnerWidth = window.innerWidth;
  return (
    <div>
      I am rendered on the client const window size is {windowInnerWidth}
      {children}
    </div>
  );
};

export default CompOne;
