import { ReactNode } from "react";

type HighlightsContainerProps = {
  children: ReactNode;
};

const HighlightsContainer = ({ children }: HighlightsContainerProps) => {
  return (
    <section className="h-[196px] sm:h-[180px] p-3 border border-outline-varient rounded-3xl overflow-hidden">
      {children}
    </section>
  );
};

export default HighlightsContainer;
