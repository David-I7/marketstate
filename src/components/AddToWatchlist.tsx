import { MouseEvent } from "react";
import { MdStarOutline, MdStar } from "react-icons/md";

const AddToWatchlist = ({
  favorites,
  coinId,
  handleFavoritesChange,
}: {
  favorites: Record<string, string>;
  coinId: string;
  handleFavoritesChange: <T>(
    e: MouseEvent<T>,
    key: string,
    value: string
  ) => void;
}) => {
  const isFavorited = favorites[coinId];

  return (
    <button
      onClick={(e) => handleFavoritesChange(e, coinId, coinId)}
      title="Add to watchlist"
      className="h-10 w-10 flex items-center justify-center"
    >
      {isFavorited ? <MdStar size={18} /> : <MdStarOutline size={18} />}
    </button>
  );
};

export default AddToWatchlist;
