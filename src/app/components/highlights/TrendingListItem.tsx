import Percentage from "@/components/Percentage";
import { formatCurrency, formatPercentage } from "@/utils/numbers";
import Link from "next/link";

type TrendingListItemProps = {
  image: string;
  name: string;
  currentPrice: number;
  price_change_perventage_24h: number;
  id: number | string;
  currencySymbol?: string;
  type?: "NFT" | "COIN";
};

const TrendingListItem = ({
  image,
  name,
  currentPrice,
  price_change_perventage_24h,
  id,
  currencySymbol,
  type = "COIN",
}: TrendingListItemProps) => {
  return (
    <li className="font-body-s">
      <Link
        href={`/currencies/${id}`}
        prefetch={false}
        className={`${
          type === "NFT" ? "pointer-events-none" : ""
        } flex h-10 items-center justify-between gap-1`}
      >
        <div className="flex gap-2">
          <div
            className={`${
              type === "NFT" ? "rounded" : "rounded-full"
            } min-h-6 min-w-6 max-h-6 max-w-6 overflow-hidden flex items-center justify-center`}
          >
            <img
              src={image}
              loading="lazy"
              className="object-cover"
              alt="Logo"
            />
          </div>
          <div className="w-full line-clamp-1">{name}</div>
        </div>

        <div className="flex gap-2">
          {formatCurrency(currentPrice, currencySymbol)}

          <Percentage percentage={price_change_perventage_24h} />
        </div>
      </Link>
    </li>
  );
};

export default TrendingListItem;
