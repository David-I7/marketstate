import { MdStarOutline, MdStar } from "react-icons/md";

const AddToWatchlist = ({
  favorites,
  coinId,
  handleFavoritesChange,
}: {
  favorites: Record<string, string>;
  coinId: string;
  handleFavoritesChange: (key: string, value: string) => void;
}) => {
  const isFavorited = favorites[coinId];

  return (
    <button
      onClick={() => handleFavoritesChange(coinId, coinId)}
      title="Add to watchlist"
      className="h-10 w-10 flex items-center justify-center"
    >
      {isFavorited ? <MdStar size={18} /> : <MdStarOutline size={18} />}
    </button>
  );
};

export default AddToWatchlist;
