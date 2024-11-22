import React, { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
};

const Card = ({ children }: CardProps) => {
  return (
    <div className="w-[308] aspect-[3/4] rounded-2xl border border-outline-varient overflow-hidden">
      {children}
    </div>
  );
};

export default Card;
