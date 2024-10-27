import Triangle from "./icons/Triangle";
import NegativeTriangle from "./icons/NegativeTriangle";
import { Icon } from "@/interfaces/icons";

type PercentageProps = {
  size?: string;
  percentage: number | string;
};

const Percentage = ({
  percentage,
  width = "8px",
  height = "5px",
  size = "14px",
}: PercentageProps & Icon) => {
  const PositiveStyle = `text-price-increasing text-[${size}] tabular-font flex items-center gap-1`;
  const NegativeStyle = `text-price-decreasing text-[${size}] tabular-font flex items-center gap-1`;
  const type = Number(percentage) < 0 ? "Negative" : "Positive";

  return (
    <span className={type === "Positive" ? PositiveStyle : NegativeStyle}>
      {type === "Positive" && (
        <Triangle
          width={width}
          height={height}
          color={"fill-price-increasing"}
        />
      )}
      {type === "Negative" && (
        <NegativeTriangle
          width={width}
          height={height}
          color="fill-price-decreasing"
        />
      )}
      {Math.abs(Number(percentage))}%
    </span>
  );
};

export default Percentage;
