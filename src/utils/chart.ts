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
  const perDay = sparklineData.length / 7;
  let daysAgo = 6;
  let counter = 0;
  return sparklineData.map((price, index) => {
    if (counter === perDay) {
      counter = 0;
      daysAgo -= 1;
    } else {
      counter += 1;
    }

    return format(subDays(new Date(), daysAgo), "d MMM");
  });
}
export function getHourlyLabels(sparklineData: number[], UTCDate: string) {
  const perFourHour = Math.ceil((sparklineData.length - 1) / 7);
  let hoursDif = 28;
  let counter = 0;
  const currentHour = getHours(UTCDate.toString());
  const currentMinutes = getMinutes(UTCDate.toString());
  return sparklineData.map((price, index) => {
    if (counter === perFourHour) {
      hoursDif -= 4;
      counter = 0;
    }
    if (index !== 0) {
      counter += 1;
    }

    const formatDif = currentHour % 4;
    const subAmount = hoursDif - (4 - formatDif === 4 ? 0 : 4 - formatDif);
    if (getHours(subHours(UTCDate.toString(), subAmount - counter)) === 0) {
      return format(
        subMinutes(
          subHours(UTCDate.toString(), subAmount - counter),
          currentMinutes
        ),
        "d MMM"
      );
    }

    // if (index === sparklineData.length - 1)
    //   return format(UTCDate.toString(), "h:mm a");

    return format(
      subMinutes(
        subHours(UTCDate.toString(), subAmount - counter),
        currentMinutes
      ),
      "h:mm a"
    );
  });
}
export function get24hData(sparklineData: number[]) {
  return sparklineData.slice(sparklineData.length - 28);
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
