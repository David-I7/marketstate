import Triangle from "./icons/Triangle";
import NegativeTriangle from "./icons/NegativeTriangle";
import { Icon } from "@/interfaces/icons";
import { formatPercentage } from "@/utils/numbers";

type PercentageProps = {
  size?: string;
  percentage: number;
};

const Percentage = ({
  percentage,
  width = "8px",
  height = "5px",
  size = "14px",
}: PercentageProps & Icon) => {
  const PositiveStyle = `text-price-increasing text-[${size}] tabular-font flex items-center gap-1`;
  const NegativeStyle = `text-price-decreasing text-[${size}] tabular-font flex items-center gap-1`;
  const type = percentage < 0 ? "Negative" : "Positive";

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
      {formatPercentage(Math.abs(percentage))}%
    </span>
  );
};

export default Percentage;
