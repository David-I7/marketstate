import Percentage from "@/components/Percentage";
import { DynamicTDProps } from "@/data/table/cryptoTable";

const CryptoTable7D = ({ coin }: DynamicTDProps) => {
  return (
    <td className="">
      <div className="flex justify-end items-center">
        <Percentage percentage={coin.price_change_percentage_7d_in_currency} />
      </div>
    </td>
  );
};

export default CryptoTable7D;
