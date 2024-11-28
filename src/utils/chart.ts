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

// export function getStepSize(sparklineData: number[]): number {
//   const min = Math.min(...sparklineData);
//   const max = Math.max(...sparklineData);

//   const dif = max - min;
//   const stepSize = Math.round(dif / 5);

//   if (stepSize < 1) {
//     return stepSize;
//   }

//   if (stepSize >= 1 && stepSize < 2.5) {
//     return 1;
//   } else if (stepSize >= 2.5 && stepSize < 5) {
//     return 2.5;
//   } else if (stepSize >= 5 && stepSize < 10) {
//     return 5;
//   } else if (stepSize >= 10 && stepSize < 25) {
//     return 10;
//   } else if (stepSize >= 25 && stepSize < 50) {
//     return 25;
//   } else if (stepSize >= 50 && stepSize < 100) {
//     return 50;
//   } else if (stepSize >= 100 && stepSize < 250) {
//     return 100;
//   } else if (stepSize >= 250 && stepSize < 500) {
//     return 250;
//   } else if (stepSize >= 500 && stepSize < 1000) {
//     return 500;
//   } else if (stepSize >= 1000 && stepSize < 2500) {
//     return 1000;
//   } else if (stepSize >= 2500 && stepSize < 5000) {
//     return 2500;
//   } else if (stepSize >= 5000 && stepSize < 10000) {
//     return 5000;
//   } else if (stepSize >= 10000 && stepSize < 25000) {
//     return 10000;
//   } else if (stepSize >= 25000 && stepSize < 50000) {
//     return 25000;
//   } else if (stepSize >= 50000 && stepSize < 100000) {
//     return 50000;
//   } else {
//     return 100000;
//   }
// }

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
