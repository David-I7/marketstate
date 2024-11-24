import React from "react";
type CardProfileImage = {
  imgSrc: string;
  alt: string;
  homePage: string;
};

const CardProfileImage = ({ imgSrc, alt, homePage }: CardProfileImage) => {
  return (
    <a
      href={homePage}
      target="_blank"
      className="cursor-pointer bottom-0 left-2 bg-surface-container-lowest translate-y-2/4 absolute rounded-full p-[2px] grid place-content-center"
    >
      <div className={imgSrc ? "" : "bg-surface-container-low"}>
        <img src={imgSrc} alt={alt} className="w-16 h-16 rounded-full" />
      </div>
    </a>
  );
};

export default CardProfileImage;
