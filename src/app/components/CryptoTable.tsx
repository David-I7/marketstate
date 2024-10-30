import Percentage from "@/components/Percentage";
import { RelevantCoinListDataType } from "@/lib/coinGecko";
import {
  formatCompactNumber,
  formatCurrency,
  toNativeCurrencyCompact,
} from "@/utils/numbers";
import { MdStarOutline } from "react-icons/md";
import ProgressBar from "@/components/ProgressBar";
import SortArrow from "@/components/SortArrow";
import LineChart from "@/components/LineChart";
import Sparkline from "@/components/Sparkline";

type CryptoTableProps = {
  data: RelevantCoinListDataType[];
};

export default async function CryptoTable({ data }: CryptoTableProps) {
  return (
    <>
      <table className={`tabular-font font-body-s`}>
        <colgroup>
          <col className="" />
          <col className="" />
          <col className="" />
          <col className="" />
          <col className="" />
          <col className="" />
          <col className="" />
          <col className="" />
          <col className="" />
          <col className="" />
          <col className="" />
        </colgroup>
        <thead>
          <tr className="">
            <th className=""></th>
            <th className="text-left cursor-pointer">
              <div className="flex items-center gap-1">
                #
                <span className="sort-arrow">
                  <SortArrow />
                </span>
              </div>
            </th>
            <th className="text-left cursor-pointer">
              <div className="flex items-center gap-1">
                Name
                <span className="sort-arrow">
                  <SortArrow />
                </span>
              </div>
            </th>
            <th className="text-right cursor-pointer">
              <div className="flex items-center gap-1 justify-end">
                <span className="sort-arrow">
                  <SortArrow />
                </span>
                Price
              </div>
            </th>
            <th className="text-right cursor-pointer">
              <div className="flex items-center gap-1 justify-end">
                <span className="sort-arrow">
                  <SortArrow />
                </span>
                1h%
              </div>
            </th>
            <th className="text-right cursor-pointer">
              <div className="flex items-center gap-1 justify-end">
                <span className="sort-arrow">
                  <SortArrow />
                </span>
                24h%
              </div>
            </th>
            <th className="text-right cursor-pointer">
              <div className="flex items-center gap-1 justify-end">
                <span className="sort-arrow">
                  <SortArrow />
                </span>
                7d%
              </div>
            </th>
            <th className="text-right cursor-pointer">
              <div className="flex items-center gap-1 justify-end">
                <span className="sort-arrow">
                  <SortArrow />
                </span>
                Market Cap
              </div>
            </th>
            <th className="text-right cursor-pointer">
              <div className="flex items-center gap-1 justify-end">
                <span className="sort-arrow">
                  <SortArrow />
                </span>
                Volume{`(24h)`}
              </div>
            </th>
            <th className="text-right">Circulating supply</th>
            <th className="text-right">Last 7 days</th>
          </tr>
        </thead>
        <tbody>
          {data.map((coin) => {
            return (
              <tr key={`tr_${coin.id}`}>
                <td className="">
                  <MdStarOutline size={18} />
                </td>
                <td>{coin.market_cap_rank}</td>
                <td>
                  <div className="flex gap-2 items-center">
                    <div className="overflow-hidden flex items-center justify-between rounded-full min-w-6 max-w-6 min-h-6 max-h-6">
                      <img src={coin.image} className="object-cover" />
                    </div>
                    <div className="">
                      <div className="font-medium">{coin.name}</div>

                      <span className="text-on-surface-body-varient-lowest font-body-xs">
                        {coin.symbol.toUpperCase()}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="text-right">
                  {formatCurrency(coin.current_price)}
                </td>
                <td>
                  <Percentage
                    percentage={coin.price_change_percentage_1h_in_currency}
                  />
                </td>
                <td>
                  <Percentage percentage={coin.price_change_percentage_24h} />
                </td>
                <td>
                  <Percentage
                    percentage={coin.price_change_percentage_7d_in_currency}
                  />
                </td>
                <td className="text-right">
                  {formatCompactNumber(coin.market_cap)}
                </td>
                <td>
                  <div className="flex flex-col items-end">
                    ${formatCompactNumber(coin.total_volume)}
                    <span className="text-on-surface-body-varient-lowest font-body-xs text-nowrap">
                      {toNativeCurrencyCompact(
                        coin.total_volume,
                        coin.current_price,
                        coin.symbol.toLocaleUpperCase()
                      )}
                    </span>
                  </div>
                </td>
                <td className="text-right">
                  <ProgressBar
                    symbol={coin.symbol}
                    circulatingSupply={coin.circulating_supply}
                    maxSupply={coin.max_supply}
                  />
                </td>
                <td>
                  <Sparkline sparklineData={coin.sparkline_in_7d.price} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <LineChart sparklineData={data[0].sparkline_in_7d.price} />
    </>
  );
}
