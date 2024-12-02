import { DynamicTDProps } from "@/data/table/exchangeTable";
import { MdOpenInNew } from "react-icons/md";

const ExchangeTableWebsite = ({ exchange }: DynamicTDProps) => {
  return (
    <td>
      <a
        target="_blank"
        className="font-medium text-primary flex gap-1 items-center"
        href={exchange.urls.website[0]}
      >
        Visit <MdOpenInNew size={18} />
      </a>
    </td>
  );
};

export default ExchangeTableWebsite;
