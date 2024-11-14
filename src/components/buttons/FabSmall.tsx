"use client";
import React, { useEffect, useRef, useState } from "react";
import ChevronUp from "../icons/ChevronUp";

const FabSmall = () => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const handleClick = () => {
    document.documentElement.scrollTo({ top: 0 });
  };

  useEffect(() => {
    const handleScroll = (e: Event) => {
      const evTarget = e.currentTarget as Document;
      if (evTarget.documentElement.scrollTop > 56) {
        buttonRef.current!.classList.remove("invisible");
      } else {
        buttonRef.current!.classList.add("invisible");
      }
    };
    document.addEventListener("scroll", handleScroll);
    //initialize in case page refreshes
    if (document.documentElement.scrollTop > 56) {
      buttonRef.current!.classList.remove("invisible");
    }
    return () => document.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <button
      ref={buttonRef}
      onClick={() => handleClick()}
      className={`invisible transition-visibility fixed bottom-3 right-3 lg:bottom-6 lg:right-6 bg-primary-container text-on-primary-container rounded-md flex gap-2 h-10 w-10 items-center justify-center shadow-level-2 z-20`}
    >
      <ChevronUp width="32px" height="32px" />
    </button>
  );
};

export default FabSmall;
