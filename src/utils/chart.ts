import { RelevantCoinData } from "@/lib/coinGecko";
import {
  format,
  subDays,
  subHours,
  getMinutes,
  getHours,
  subMinutes,
} from "date-fns";

export function getChartColor(sparklineData: number[]) {
  const start = sparklineData[0];
  const end = sparklineData[sparklineData.length - 1];

  if (start - end <= 0) return "#13BE49"; // Price increasing color
  if (start - end > 0) return "#E00033"; // Price decreasing color
}

export function getDailyLabels(sparklineData: number[], UTCDate: string) {
  const perDay = Math.ceil(sparklineData.length / 7);
  let daysAgo = 6;
  let counter = 0;
  return sparklineData.map((price, index) => {
    if (counter === perDay) {
      counter = 0;
      daysAgo -= 1;
    } else {
      counter += 1;
    }

    return format(subDays(UTCDate.toString(), daysAgo), "d MMM");
  });
}
export function getHourlyLabels(sparklineData: number[], UTCDate: string) {
  const perTwoHour = sparklineData.length / 7;
  let hoursDif = 28;
  let counter = 0;
  const currentHour = getHours(UTCDate.toString());
  const currentMinutes = getMinutes(UTCDate.toString());
  return sparklineData.map((price, index) => {
    if (counter === perTwoHour) {
      hoursDif -= 4;
      counter = 0;
    }
    if (index !== 0) {
      counter += 1;
    }

    const formatDif = currentHour % 4;
    const subAmount = hoursDif - (4 - formatDif === 4 ? 0 : 4 - formatDif);

    const subtractedDate = subHours(UTCDate.toString(), subAmount - counter);

    if (getHours(subtractedDate) === 0) {
      return format(subMinutes(subtractedDate, currentMinutes), "d MMM");
    }

    return format(subMinutes(subtractedDate, currentMinutes), "h:mm a");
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

export function get7dPriceCandleStickData(
  sparklineData: number[],
  UTCDate: string
): CandleStickData[] {
  let CandleStickData: CandleStickData[] = [];
  const perDayData = Math.ceil(sparklineData.length / 7);
  let dayEnd = perDayData;
  let dayStart = 0;
  let periodEnd = 0;
  let periodStart = 0;
  let daysAgo = 7;

  while (dayStart < sparklineData.length) {
    const oneDayData = sparklineData.slice(
      dayStart === 0 ? 0 : dayStart - 1,
      dayEnd === perDayData * 7 ? 1000 : dayEnd
    );

    const perPeriod = Math.floor(oneDayData.length / 6);
    periodStart = 0;
    periodEnd = perPeriod;
    let counter = 0;
    while (periodStart < oneDayData.length) {
      const hourlyPeriodData = oneDayData.slice(
        periodStart === 0 ? 0 : periodStart - 1,
        periodEnd === perPeriod * 6 ? 1000 : periodEnd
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

      const x = subHours(UTCDate.toString(), daysAgo * 24 - counter).getTime();

      counter += 4;

      const candleStickData = {
        o,
        h,
        l,
        c,
        x,
      };

      CandleStickData.push(candleStickData);

      periodStart = periodEnd === perPeriod * 6 ? 1000 : periodEnd;
      periodEnd += perPeriod;
    }

    dayStart = perDayData * 7 === dayEnd ? 1000 : dayEnd;
    dayEnd += perDayData;
    daysAgo -= 1;
  }

  return CandleStickData;
}

export function getCandleStickData(
  coin: RelevantCoinData,
  dataType: "marketcap" | "price"
): CandleStickData[] {
  if (dataType === "price") {
    return get7dPriceCandleStickData(
      coin.market_data.sparkline_7d.price,
      coin.last_updated
    );
  } else {
    return get7dMarketCapCandleStickData(
      coin.market_data.sparkline_7d.price,
      coin.last_updated,
      coin.market_data.circulating_supply
    );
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

  return get7dPriceCandleStickData(marketCapSparkline, UTCDate);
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

  return getMarketCapSparkline(sparklineData, circulatingSupply).slice(
    sparklineData.length - 28
  );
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
