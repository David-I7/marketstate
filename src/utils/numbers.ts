export function formatCurrency(
  currency: number,
  precision: number = 2
): string {
  const res = currency.toLocaleString("en-Us", {
    maximumFractionDigits: precision,
  });
  const regex = new RegExp(`(\d{1,3},\d{${precision}})?`);
  console.log(regex.test(res));
  return "";
}

export function formatPercentage(
  percentage: number,
  precision: number = 2
): string {
  //rounds the last digit
  return percentage.toFixed(precision);
}

formatCurrency(100000, 2);
