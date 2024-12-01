import { RelevantCoinData } from "@/lib/coinGecko";
import { format, subHours, getMinutes, getHours, subMinutes } from "date-fns";
import { formatCompactNumber, formatCurrencyPlain } from "./numbers";
import {
  BubbleDataPoint,
  ChartArea,
  ChartData,
  ChartTypeRegistry,
  CoreScaleOptions,
  FinancialDataPoint,
  Point,
  Scale,
} from "chart.js";

export function getChartColor(sparklineData: number[]) {
  const start = sparklineData[0];
  const end = sparklineData[sparklineData.length - 1];

  if (start - end <= 0) return "#13BE49"; // Price increasing color
  if (start - end > 0) return "#E00033"; // Price decreasing color
}

export function getDailyLabels(sparklineData: number[], UTCDate: string) {
  let daysAgo = 7;
  let counter = 2; //start at 2 because we have 167 elements
  return sparklineData.map((price, index) => {
    const date = format(
      subHours(UTCDate.toString(), daysAgo * 24 - counter),
      "d MMM"
    );

    counter += 1;
    return date;
  });
}
export function getHourlyLabels(sparklineData: number[], UTCDate: string) {
  let hoursDif = 27;
  let counter = 0;
  const currentMinutes = getMinutes(UTCDate.toString());
  return sparklineData.map((price, index) => {
    const subtractedDate = subHours(UTCDate.toString(), hoursDif - counter);

    let formatedDate!: string;

    if (getHours(subtractedDate) === 0) {
      formatedDate = format(
        subMinutes(subtractedDate, currentMinutes),
        "d MMM"
      );
    } else if (index === sparklineData.length - 1) {
      formatedDate = formatedDate = format(subtractedDate, "h:mm a");
    } else {
      formatedDate = format(
        subMinutes(subtractedDate, currentMinutes),
        "h:mm a"
      );
    }

    counter += 1;

    return formatedDate;
  });
}
export function get24hData(sparklineData: number[]) {
  return sparklineData.slice(sparklineData.length - 28);
}

export type CandleStickData = {
  o: number;
  h: number;
  l: number;
  c: number;
  x: number;
};

export function get7dPriceCandleStickDataB(
  sparklineData: number[],
  UTCDate: string
): CandleStickData[] {
  let CandleStickData: CandleStickData[] = [];
  const perDayData = 24;
  let dayEnd = 1;
  let dayStart = 0;
  const periodAmount = 6;
  let periodEnd = 0;
  let periodStart = 0;
  let daysAgo = 7;
  const currentMinutes = getMinutes(UTCDate.toString());
  let counter = 4; // counter starts at 4 to show closing prices not opening

  while (dayEnd <= 7) {
    const oneDayData = sparklineData.slice(
      dayStart === 0 ? 0 : dayStart * perDayData - 1,
      dayEnd === 7 ? 1000 : dayEnd * perDayData
    );

    const perPeriod = Math.floor(oneDayData.length / periodAmount);
    periodStart = 0;
    periodEnd = 1;

    while (periodEnd <= periodAmount) {
      const hourlyPeriodData = oneDayData.slice(
        periodStart === 0 ? 0 : periodStart * perPeriod - 1,
        periodEnd === 6 ? 1000 : periodEnd * perPeriod
      );

      const o = hourlyPeriodData[0];
      const c = hourlyPeriodData[hourlyPeriodData.length - 1];

      const { h, l } = hourlyPeriodData.reduce(
        (acc, price) => {
          if (price > acc.h) {
            acc.h = price;
          }
          if (price < acc.l) {
            acc.l = price;
          }

          return acc;
        },
        {
          h: Number.NEGATIVE_INFINITY,
          l: Number.POSITIVE_INFINITY,
        }
      );

      let x!: number;

      x = subMinutes(
        subHours(UTCDate.toString(), daysAgo * 24 - counter),
        currentMinutes
      ).getTime();

      counter += 24 / periodAmount;

      const candleStickData = {
        o,
        h,
        l,
        c,
        x,
      };

      CandleStickData.push(candleStickData);
      periodStart += 1;
      periodEnd += 1;
    }
    dayStart += 1;
    dayEnd += 1;
  }

  return CandleStickData;
}

export function get24hPriceCandleStickDataB(
  sparklineData: number[],
  UTCDate: string
): CandleStickData[] {
  let CandleStickData: CandleStickData[] = [];

  const totalData = 28;
  const periodAmount = 2;
  let periodEnd = periodAmount;
  let periodStart = 0;
  let hoursAgo = 28;
  const currentMinutes = getMinutes(UTCDate.toString());
  let counter = 2;

  while (periodEnd <= totalData) {
    const periodData = sparklineData.slice(
      periodStart === 0 ? 0 : periodStart - 1,
      periodEnd === totalData ? 1000 : periodEnd
    );

    const o = periodData[0];
    const c = periodData[periodData.length - 1];

    const { h, l } = periodData.reduce(
      (acc, price) => {
        if (price > acc.h) {
          acc.h = price;
        }
        if (price < acc.l) {
          acc.l = price;
        }

        return acc;
      },
      {
        h: Number.NEGATIVE_INFINITY,
        l: Number.POSITIVE_INFINITY,
      }
    );

    let x!: number;

    x = subMinutes(
      subHours(UTCDate.toString(), hoursAgo - counter),
      currentMinutes
    ).getTime();

    counter += 2;

    const candleStickData = {
      o,
      h,
      l,
      c,
      x,
    };

    CandleStickData.push(candleStickData);
    periodStart += periodAmount;
    periodEnd += periodAmount;
  }

  return CandleStickData;
}

export function getCandleStickData(
  coin: RelevantCoinData,
  dataType: "marketcap" | "price",
  timeframe: "24h" | "7d"
): CandleStickData[] {
  if (dataType === "price") {
    if (timeframe === "7d") {
      return get7dPriceCandleStickDataB(
        coin.market_data.sparkline_7d.price,
        coin.last_updated
      );
    } else {
      return get24hPriceCandleStickDataB(
        coin.market_data.sparkline_7d.price.slice(
          coin.market_data.sparkline_7d.price.length - 28
        ),
        coin.last_updated
      );
    }
  } else {
    if (timeframe === "7d") {
      return get7dMarketCapCandleStickData(
        coin.market_data.sparkline_7d.price,
        coin.last_updated,
        coin.market_data.circulating_supply
      );
    } else {
      return get24hMarketCapCandleStickData(
        coin.market_data.sparkline_7d.price,
        coin.last_updated,
        coin.market_data.circulating_supply
      );
    }
  }
}

export function get7dMarketCapCandleStickData(
  sparklineData: number[],
  UTCDate: string,
  circulatingSupply: number
): CandleStickData[] {
  const marketCapSparkline = getMarketCapSparkline(
    sparklineData,
    circulatingSupply
  );

  return get7dPriceCandleStickDataB(marketCapSparkline, UTCDate);
}
export function get24hMarketCapCandleStickData(
  sparklineData: number[],
  UTCDate: string,
  circulatingSupply: number
): CandleStickData[] {
  const marketCapSparkline = get24hMarketCapSparkline(
    sparklineData,
    circulatingSupply
  );

  return get24hPriceCandleStickDataB(marketCapSparkline, UTCDate);
}

export function getMarketCapSparkline(
  sparklineData: number[],
  circulatingSupply: number
) {
  //market cap is price of coin * circulating supply
  const marketCapSparkline: number[] = [];

  sparklineData.forEach((price) => {
    marketCapSparkline.push(price * circulatingSupply);
  });

  return marketCapSparkline;
}
export function get24hMarketCapSparkline(
  sparklineData: number[],
  circulatingSupply: number
) {
  //market cap is price of coin * circulating supply
  const marketCapSparkline: number[] = [];

  for (let i = sparklineData.length - 28; i < sparklineData.length; i++) {
    marketCapSparkline.push(sparklineData[i] * circulatingSupply);
  }
  console.log(marketCapSparkline.length);
  return marketCapSparkline;
}

export function getChartLabels(
  dataType: "marketcap" | "price",
  timeframe: "7d" | "24h",
  coin: RelevantCoinData
): string[] {
  if (dataType === "price") {
    if (timeframe === "7d")
      return getDailyLabels(
        coin.market_data.sparkline_7d.price,
        coin.last_updated
      );
    else
      return getHourlyLabels(
        get24hData(coin.market_data.sparkline_7d.price),
        coin.last_updated
      );
  } else {
    if (timeframe === "7d")
      return getDailyLabels(
        getMarketCapSparkline(
          coin.market_data.sparkline_7d.price,
          coin.market_data.circulating_supply
        ),
        coin.last_updated
      );
    else
      return getHourlyLabels(
        get24hMarketCapSparkline(
          coin.market_data.sparkline_7d.price,
          coin.market_data.circulating_supply
        ),
        coin.last_updated
      );
  }
}

export function getSparklineData(
  dataType: "marketcap" | "price",
  timeframe: "7d" | "24h",
  coin: RelevantCoinData
): number[] {
  if (dataType === "price") {
    if (timeframe === "7d") {
      return coin.market_data.sparkline_7d.price;
    } else return get24hData(coin.market_data.sparkline_7d.price);
  } else {
    if (timeframe === "7d") {
      return getMarketCapSparkline(
        coin.market_data.sparkline_7d.price,
        coin.market_data.circulating_supply
      );
    } else
      return get24hMarketCapSparkline(
        coin.market_data.sparkline_7d.price,
        coin.market_data.circulating_supply
      );
  }
}

export function getBarThickness(
  timeframe: "24h" | "7d",
  inRangeSmall: boolean
): number {
  if (timeframe === "24h") {
    if (inRangeSmall) return 16;
    else return 24;
  } else {
    if (inRangeSmall) return 6;
    else return 10;
  }
}

export function getFormatedText(
  dataType: "marketcap" | "price",
  targetText: number
): string {
  if (dataType === "price") {
    return targetText < 1
      ? `$${formatCurrencyPlain(targetText)}`
      : `$${formatCurrencyPlain(targetText, 0, 0)}`;
  } else {
    return `$${formatCompactNumber(targetText)}`;
  }
}

export function getGradient(
  ctx: CanvasRenderingContext2D,
  chartArea: ChartArea,
  data: ChartData<
    keyof ChartTypeRegistry,
    (
      | number
      | [number, number]
      | Point
      | BubbleDataPoint
      | FinancialDataPoint
      | null
    )[],
    unknown
  >,
  scales: {
    [key: string]: Scale<CoreScaleOptions>;
  }
) {
  const { bottom } = chartArea;
  const { y } = scales;
  const gradientBorder = ctx.createLinearGradient(0, 0, 0, bottom);
  let shift = y.getPixelForValue(data.datasets[0].data[0] as number) / bottom;
  if (shift > 1) {
    shift = 1;
  } else if (shift < 0) {
    shift = 0;
  }
  gradientBorder.addColorStop(0, "#13BE49");
  gradientBorder.addColorStop(shift, "#13BE49");
  gradientBorder.addColorStop(shift, "#E00033");
  gradientBorder.addColorStop(1, "#E00033");
  return gradientBorder;
}

// Create gradients
export const createAboveGradient = (ctx: CanvasRenderingContext2D) => {
  const gradient = ctx.createLinearGradient(0, 0, 0, ctx.canvas.height);
  gradient.addColorStop(0, "#13BE4960");
  gradient.addColorStop(1, "#13BE4905");
  return gradient;
};

export const marketCapGradient = (ctx: CanvasRenderingContext2D) => {
  const gradient = ctx.createLinearGradient(0, 0, 0, ctx.canvas.height);
  gradient.addColorStop(0, "#2d5dff60");
  gradient.addColorStop(1, "#2d5dff10");
  return gradient;
};

export const createBelowGradient = (ctx: CanvasRenderingContext2D) => {
  const gradient = ctx.createLinearGradient(0, 0, 0, ctx.canvas.height);
  gradient.addColorStop(0, "#E0003305");
  gradient.addColorStop(1, "#E0003360");
  return gradient;
};
