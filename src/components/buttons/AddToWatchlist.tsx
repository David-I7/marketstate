import { Favorites } from "@/app/components/cryptoTable/CryptoTable";
import { RelevantCoinListDataType } from "@/lib/coinGecko";
import { MouseEvent, useState, useTransition } from "react";
import { MdStarOutline, MdStar } from "react-icons/md";

const AddToWatchlist = ({
  favorites,
  handleFavoritesChange,
  coin,
}: {
  favorites: Favorites;
  coin: RelevantCoinListDataType;
  handleFavoritesChange: <T>(
    e: MouseEvent<T>,
    key: string,
    coinName: string
  ) => void;
}) => {
  const [isFavorited, setIsFavorited] = useState<boolean>(
    Boolean(favorites[coin.id])
  );
  const [isPending, startTransition] = useTransition();

  return (
    <button
      onClick={(e) => {
        setIsFavorited(!isFavorited);
        startTransition(() => {
          handleFavoritesChange(e, coin.id, coin.name);
        });
      }}
      title={!isFavorited ? "Add to watchlist" : "Remove from watchlist"}
      className="h-10 w-10 flex items-center justify-center"
    >
      {isFavorited ? <MdStar size={18} /> : <MdStarOutline size={18} />}
    </button>
  );
};

export default AddToWatchlist;
