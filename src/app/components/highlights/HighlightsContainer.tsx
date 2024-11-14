import { ReactNode } from "react";

type HighlightsContainerProps = {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

const HighlightsContainer = ({
  children,
  className,
  style,
}: HighlightsContainerProps) => {
  return (
    <section
      style={style}
      className={`${className} h-[196px] lg:h-[180px] p-3 border border-outline-varient rounded-3xl overflow-hidden sm:flex-1`}
    >
      {children}
    </section>
  );
};

export default HighlightsContainer;
