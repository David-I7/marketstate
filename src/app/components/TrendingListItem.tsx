import Triangle from "@/components/icons/Triangle";
import NegativeTriangle from "@/components/icons/NegativeTriangle";
import Link from "next/link";
import Trending from "@/components/icons/Trending";

type TrendingListItemProps = {
  image: string;
  name: string;
  currentPrice: number | string;
  price_change_perventage_24h: string | number;
  id: string | number;
};

const TrendingListItem = () => {
  return (
    <div>
      <div>
        <Trending />
        <p>Trending Coins</p>
        <button>View more &gt; </button>
      </div>

      <Link href={"/"} prefetch={false}></Link>
    </div>
  );
};

export default TrendingListItem;
