import React, { Children, ReactElement } from "react";

type CardBannerProps = {
  imgSrc: string;
  children: ReactElement;
};

const CardBanner = ({ imgSrc, children }: CardBannerProps) => {
  return (
    <div className="h-1/3 w-full relative">
      <div
        className={`${
          imgSrc ? "" : "bg-surface-container-low"
        } h-full w-full darken-image`}
      >
        <img src={imgSrc} loading="lazy" alt="" className="object-cover" />
      </div>
      {children}
    </div>
  );
};

export default CardBanner;
