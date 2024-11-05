import { MdStarOutline } from "react-icons/md";

const AddToWatchlist = ({
  favorites,
  coinId,
}: {
  favorites: Record<string, string>;
  coinId: string;
}) => {
  const isFavorited = favorites[coinId];

  return (
    <button
      title="Add to watchlist"
      className="h-10 w-10 flex items-center justify-center"
    >
      <MdStarOutline
        color={isFavorited ? "yellow" : "currentColor"}
        size={18}
      />
    </button>
  );
};

export default AddToWatchlist;
