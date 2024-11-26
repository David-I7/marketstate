import { formatCompactNumber, formatCurrency } from "@/utils/numbers";

type ProgressBarProps = {
  circulatingSupply: number;
  maxSupply: number;
  symbol: string;
  compact?: boolean;
};

export default function ProgressBar({
  circulatingSupply,
  maxSupply,
  symbol,
  compact = true,
}: ProgressBarProps) {
  const fillPercentage = circulatingSupply / maxSupply;
  const widthPercentage = fillPercentage * 100;

  return (
    <>
      {fillPercentage < 1 ? (
        <>
          {compact
            ? formatCompactNumber(circulatingSupply, symbol.toUpperCase())
            : formatCurrency(circulatingSupply, symbol.toUpperCase(), 0, 0)}
          <div className="mt-1 flex min-h-1 max-h-1 rounded-full w-full bg-surface-container-low">
            <div
              style={{ width: `${widthPercentage.toFixed(0)}%` }}
              className={`bg-surface-container-high min-h-full rounded-full`}
            ></div>
          </div>
        </>
      ) : compact ? (
        formatCompactNumber(circulatingSupply, symbol.toUpperCase())
      ) : (
        formatCurrency(circulatingSupply, symbol.toUpperCase(), 0, 0)
      )}
    </>
  );
}
