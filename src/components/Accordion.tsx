import React, { ReactNode, useLayoutEffect, useRef } from "react";
import ChevronDown from "./icons/ChevronDown";

type AccordionProps = {
  label: string;
  ariaControlsId: string;
  isExpanded: boolean;
  toogleExpanded: () => void;
  children: ReactNode;
};

const Accordion = ({
  label,
  ariaControlsId,
  isExpanded,
  toogleExpanded,
  children,
}: AccordionProps) => {
  const AccordionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const accordionRefCurrent = AccordionRef.current!;

    const animateHeight = () => {
      const content = [...accordionRefCurrent.children];
      let contentHeight: number = 0;

      content.forEach((child) => {
        contentHeight += child.clientHeight;
      });

      accordionRefCurrent.style.height = `${contentHeight}px`;
    };
    animateHeight();

    window.addEventListener("resize", animateHeight);

    return () => {
      window.removeEventListener("resize", animateHeight);
    };
  }, [isExpanded]);

  return (
    <div
      ref={AccordionRef}
      className={`${""} flex flex-col rounded-xl bg-surface-container-low px-3 transition-[height]`}
      aria-controls={ariaControlsId}
      aria-expanded={isExpanded}
      tabIndex={0}
    >
      <div
        onClick={toogleExpanded}
        className="flex items-center flex-shrink-0 gap-2 font-medium cursor-pointer justify-between min-h-[54px] py-2"
      >
        {label}

        <div
          className={`${isExpanded ? "-rotate-180" : ""} transition-transform`}
        >
          <ChevronDown width="24px" height="24px" />
        </div>
      </div>
      {isExpanded && children}
    </div>
  );
};

export default Accordion;
