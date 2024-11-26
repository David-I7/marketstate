import Triangle from "./icons/Triangle";
import NegativeTriangle from "./icons/NegativeTriangle";
import { Icon } from "@/interfaces/icons";
import { formatPercentage } from "@/utils/numbers";

type PercentageProps = {
  size?: string;
  percentage: number;
  MIN_MAX_PRECISION?: number;
  currentColor?: boolean;
  style?: React.CSSProperties;
};

const Percentage = ({
  currentColor = false,
  percentage,
  width = "8px",
  height = "5px",
  size = "14px",
  style,
  MIN_MAX_PRECISION = 2,
}: PercentageProps & Icon) => {
  const CurrentColorStyles = `tabular-font flex items-center gap-1`;
  const PositiveStyle = `text-price-increasing text-[${size}] tabular-font flex items-center gap-1`;
  const NegativeStyle = `text-price-decreasing text-[${size}] tabular-font flex items-center gap-1`;
  const type = percentage < 0 ? "Negative" : "Positive";

  return (
    <div
      style={style}
      className={
        currentColor
          ? CurrentColorStyles
          : type === "Positive"
          ? PositiveStyle
          : NegativeStyle
      }
    >
      {type === "Positive" && (
        <Triangle
          width={width}
          height={height}
          color={currentColor ? "currentColor" : "fill-price-increasing"}
        />
      )}
      {type === "Negative" && (
        <NegativeTriangle
          width={width}
          height={height}
          color={currentColor ? "currentColor" : "fill-price-decreasing"}
        />
      )}
      {formatPercentage(Math.abs(percentage), MIN_MAX_PRECISION)}%
    </div>
  );
};

export default Percentage;
