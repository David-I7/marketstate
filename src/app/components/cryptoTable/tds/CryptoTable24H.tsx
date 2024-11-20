import { DynamicTDProps } from "@/data/table/cryptoTable";
import Percentage from "@/components/Percentage";

const CryptoTable24H = ({ coin }: DynamicTDProps) => {
  return (
    <td className="">
      <div className="flex justify-end items-center">
        <Percentage percentage={coin.price_change_percentage_24h} />
      </div>
    </td>
  );
};

export default CryptoTable24H;
