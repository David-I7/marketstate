import { ReactNode } from "react";

type HighlightsContainerProps = {
  children: ReactNode;
};

const HighlightsContainer = ({ children }: HighlightsContainerProps) => {
  return (
    <section className="h-[196px] lg:h-[180px]  p-3 border border-outline-varient rounded-3xl overflow-hidden sm:flex-1">
      {children}
    </section>
  );
};

export default HighlightsContainer;
