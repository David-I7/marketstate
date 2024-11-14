import { MouseEvent, useState, useTransition } from "react";
import { MdStarOutline, MdStar } from "react-icons/md";

const AddToWatchlist = ({
  favorites,
  coinId,
  handleFavoritesChange,
  coinName,
}: {
  favorites: Record<string, string>;
  coinId: string;
  coinName: string;
  handleFavoritesChange: <T>(
    e: MouseEvent<T>,
    key: string,
    value: string
  ) => void;
}) => {
  const [isFavorited, setIsFavorited] = useState<boolean>(
    Boolean(favorites[coinId])
  );
  const [isPending, startTransition] = useTransition();

  return (
    <button
      onClick={(e) => {
        setIsFavorited(!isFavorited);
        startTransition(() => {
          handleFavoritesChange(e, coinId, coinName);
        });
      }}
      title="Add to watchlist"
      className="h-10 w-10 flex items-center justify-center"
    >
      {isFavorited ? <MdStar size={18} /> : <MdStarOutline size={18} />}
    </button>
  );
};

export default AddToWatchlist;
