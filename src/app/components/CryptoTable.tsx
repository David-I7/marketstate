import Percentage from "@/components/Percentage";
import { RelevantCoinListDataType } from "@/lib/coinGecko";
import {
  formatCompactNumber,
  formatCurrency,
  toNativeCurrencyCompact,
} from "@/utils/numbers";
import styles from "../home.module.css";
import { MdStarOutline } from "react-icons/md";

type CryptoTableProps = {
  data: RelevantCoinListDataType[];
};

export default async function CryptoTable({ data }: CryptoTableProps) {
  console.log(styles.crypto_table);

  return (
    <>
      <table className={`${styles.crypto_table} tabular-font font-body-s`}>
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
          <tr>
            <th></th>
            <th className="text-left">#</th>
            <th className="text-left">Name</th>
            <th className="text-right">Price</th>
            <th className="text-right">1h%</th>
            <th className="text-right">24%</th>
            <th className="text-right">7d%</th>
            <th className="text-right">Market Cap</th>
            <th className="text-right">Volume{`(24h)`}</th>
            <th className="text-right">Circulating supply</th>
            <th className="text-right">Last 7 days</th>
          </tr>
        </thead>
        <tbody>
          {data.map((coin) => {
            return (
              <tr>
                <td>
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

                      <span className="text-on-surface-body-varient-lowest">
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
                  {formatCompactNumber(
                    coin.circulating_supply,
                    coin.symbol.toUpperCase()
                  )}
                </td>
                <td>Chart</td>
              </tr>
            );
          })}
        </tbody>
        <tfoot></tfoot>
      </table>
    </>
  );
}
