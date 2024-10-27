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
};

const TrendingListItem = ({
  image,
  name,
  currentPrice,
  price_change_perventage_24h,
  id,
  currencySymbol,
}: TrendingListItemProps) => {
  return (
    <li className="font-body-s">
      <Link
        href={`/${id}`}
        prefetch={false}
        className="flex h-10 items-center justify-between"
      >
        <div className="flex gap-2">
          <div className="h-6 w-6 rounded-full overflow-hidden flex items-center justify-center">
            <img src={image} loading="lazy" className="object-cover" />
          </div>
          {name}
        </div>

        <div className="flex gap-1">
          {formatCurrency(currentPrice, currencySymbol)}

          <Percentage
            percentage={formatPercentage(price_change_perventage_24h)}
          />
        </div>
      </Link>
    </li>
  );
};

export default TrendingListItem;
