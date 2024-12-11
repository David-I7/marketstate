"use client";

import React, { ReactNode, useLayoutEffect, useRef, useState } from "react";

const ABOUT_CUTOFF_HEIGHT = 128;

const AboutReadMore = ({ children }: { children: ReactNode }) => {
  const aboutRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  useLayoutEffect(() => {
    const aboutRefCurrent = aboutRef.current!;

    if (aboutRefCurrent.scrollHeight <= 128) {
      buttonRef.current!.classList.add("hidden");
      buttonRef.current!.classList.add("pointer-events-none");
      aboutRefCurrent.classList.add("after:hidden");
      aboutRefCurrent.style.height = "auto";
    }
  }, []);

  const handleClick = () => {
    const paragraphContainer = aboutRef.current!;

    if (isOpen) {
      paragraphContainer.style.height = `${ABOUT_CUTOFF_HEIGHT}px`;
      paragraphContainer.classList.remove("after:hidden");
      setIsOpen(false);
    } else {
      paragraphContainer.style.height = `${paragraphContainer.scrollHeight}px`;
      paragraphContainer.classList.add("after:hidden");
      setIsOpen(true);
    }
  };

  return (
    <div className={`relative ${isOpen ? "pb-4" : ""}`}>
      <div
        id="about_paragragh_section"
        ref={aboutRef}
        className="about h-32 overflow-hidden transition-height duration-300"
      >
        {children}
      </div>
      <button
        aria-expanded={isOpen}
        aria-controls="about_paragragh_section"
        ref={buttonRef}
        onClick={handleClick}
        className={`text-primary font-medium absolute-horizontal-center bottom-0 z-10 h-10 px-4 hover:brightness-85 rounded-md transition-[brightness]`}
      >
        {isOpen ? "Read Less" : "Read More"}
      </button>
    </div>
  );
};

export default AboutReadMore;
