import { format, subDays } from "date-fns";

export function getChartColor(sparklineData: number[]) {
  const start = sparklineData[0];
  const end = sparklineData[sparklineData.length - 1];

  if (start - end <= 0) return "#13BE49"; // Price increasing color
  if (start - end > 0) return "#E00033"; // Price decreasing color
}

export function getDailyLabels(sparklineData: number[]) {
  const perDay = Math.ceil(sparklineData.length / 7);
  let daysAgo = 6;
  let counter = 0;
  return sparklineData.map((price, index) => {
    if (counter === perDay) {
      counter = 0;
      daysAgo -= 1;
    }
    counter += 1;
    return format(subDays(new Date(), daysAgo), "d MMM");
  });
}

export function getStepSize(sparklineData: number[]): number {
  const min = Math.min(...sparklineData);
  const max = Math.max(...sparklineData);

  const dif = max - min;

  return Math.round(dif / 2);
}

export function getMarketCapSparkline(
  sparklineData: number[],
  circulatingSupply: number
) {
  const marketCapSparkline: number[] = [];

  sparklineData.forEach((price) => {
    marketCapSparkline.push(price * circulatingSupply);
  });

  return marketCapSparkline;
}
